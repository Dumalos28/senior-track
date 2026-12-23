#!/usr/bin/env node
/**
 * One-command publish: creates the GitHub repo, enables GitHub Pages (Actions),
 * pushes main, waits for the workflow, and prints the live URL.
 *
 *   npm run publish                 # repo name: senior-track
 *   npm run publish -- --repo name  # custom repo name
 *
 * Requires the GitHub CLI, authenticated once:
 *   gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const repoFlag = process.argv.indexOf('--repo');
const repoName = repoFlag > -1 && process.argv[repoFlag + 1] ? process.argv[repoFlag + 1] : 'senior-track';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function sh(cmd, args) {
	try {
		return execFileSync(cmd, args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
	} catch {
		return null;
	}
}

function shLive(cmd, args) {
	const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
	return result.status === 0;
}

/* ── 1. GitHub CLI must be authenticated ──────────────────────────────────── */
const login = sh('gh', ['api', 'user', '--jq', '.login']);
if (!login) {
	console.error('\nGitHub CLI is not logged in.\n');
	console.error('Run this once in a terminal, approve it in your browser, then retry:\n');
	console.error('  gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"\n');
	process.exit(1);
}
console.log(`• GitHub account: ${login}`);

/* ── 2. Git repo + identity + commit ──────────────────────────────────────── */
if (!existsSync(resolve(root, '.git'))) {
	sh('git', ['init', '-b', 'main']);
}

const name = sh('git', ['config', 'user.name']);
const email = sh('git', ['config', 'user.email']);
if (!name || !email) {
	const ghName = sh('gh', ['api', 'user', '--jq', '.name']) || login;
	sh('git', ['config', '--local', 'user.name', ghName]);
	sh('git', ['config', '--local', 'user.email', `${login}@users.noreply.github.com`]);
}

const status = sh('git', ['status', '--porcelain']);
if (status) {
	sh('git', ['add', '-A']);
	const commit = sh('git', ['commit', '-m', 'Publish The Senior Track']);
	if (commit === null) {
		console.error('Could not commit the current changes.');
		process.exit(1);
	}
	console.log('• Committed pending changes');
}

sh('gh', ['auth', 'setup-git']);

const repoFull = `${login}/${repoName}`;
const remoteUrl = `https://github.com/${repoFull}.git`;
const existingRemote = sh('git', ['remote', 'get-url', 'origin']);
if (existingRemote) sh('git', ['remote', 'set-url', 'origin', remoteUrl]);
else sh('git', ['remote', 'add', 'origin', remoteUrl]);

/* ── 3. Create the repo if it does not exist yet ──────────────────────────── */
const exists = sh('gh', ['repo', 'view', repoFull, '--json', 'name']);
if (!exists) {
	console.log(`• Creating public repo ${repoFull} …`);
	const ok = shLive('gh', [
		'repo',
		'create',
		repoFull,
		'--public',
		'--description',
		'The Senior Track — short notes, real sources, and the habits that make you someone who can build.',
	]);
	if (!ok) {
		console.error('gh repo create failed.');
		process.exit(1);
	}
} else {
	console.log(`• Repo ${repoFull} already exists — reusing it`);
}

/* ── 4. Enable GitHub Pages with GitHub Actions as the source ─────────────── */
let pagesOk = false;
if (sh('gh', ['api', '-X', 'POST', `repos/${repoFull}/pages`, '-f', 'build_type=workflow']) !== null) {
	pagesOk = true;
} else if (sh('gh', ['api', '-X', 'PUT', `repos/${repoFull}/pages`, '-f', 'build_type=workflow']) !== null) {
	pagesOk = true;
}
console.log(pagesOk ? '• GitHub Pages enabled (source: GitHub Actions)' : '• Pages setting unchanged (enable it in repo Settings → Pages → GitHub Actions)');

/* ── 5. Push main ──────────────────────────────────────────────────────────── */
console.log('• Pushing main to GitHub …');
const pushed = shLive('git', ['push', '-u', 'origin', 'main']);
if (!pushed) {
	console.error('git push failed.');
	process.exit(1);
}

/* ── 6. Wait for the Deploy workflow ──────────────────────────────────────── */
const headSha = sh('git', ['rev-parse', 'HEAD']);
const isUserSite = repoName.toLowerCase() === `${login}.github.io`.toLowerCase();
const siteUrl = isUserSite ? `https://${login}.github.io/` : `https://${login}.github.io/${repoName}/`;

console.log('• Waiting for the GitHub Actions build & deploy (usually 1–3 minutes) …');

let conclusion = null;
let runUrl = '';
for (let i = 0; i < 72; i++) {
	await sleep(5000);
	const raw = sh('gh', ['run', 'list', '--repo', repoFull, '--limit', '6', '--json', 'databaseId,status,conclusion,headSha,url']);
	if (!raw) continue;
	let runs;
	try {
		runs = JSON.parse(raw);
	} catch {
		continue;
	}
	const run = runs.find((r) => r.headSha === headSha) || (runs.length === 1 ? runs[0] : null);
	if (!run) continue;
	runUrl = run.url || '';
	if (run.status === 'completed') {
		conclusion = run.conclusion;
		break;
	}
}

if (conclusion !== 'success') {
	console.error(`\n✗ The workflow did not finish successfully${conclusion ? ` (conclusion: ${conclusion})` : ' within 6 minutes'}.`);
	if (runUrl) console.error(`  Inspect it: ${runUrl}`);
	else console.error(`  Inspect it: gh run list --repo ${repoFull}`);
	console.error(`  Repo: https://github.com/${repoFull}`);
	process.exit(1);
}
console.log('• Workflow succeeded. Waiting for GitHub Pages to serve the site …');

let live = false;
for (let i = 0; i < 36; i++) {
	try {
		const res = await fetch(siteUrl, { method: 'GET', signal: AbortSignal.timeout(9000) });
		if (res.ok) {
			live = true;
			break;
		}
	} catch {
		/* not up yet */
	}
	await sleep(5000);
}

console.log('\n──────────────────────────────────────────────────────────');
console.log(live ? '✓ Published and live' : '… Workflow done; Pages is still propagating (check the URL in a minute)');
console.log(`  Live:  ${siteUrl}`);
console.log(`  Repo:  https://github.com/${repoFull}`);
console.log('──────────────────────────────────────────────────────────\n');

if (!live) process.exitCode = 2;
