import type { Track } from './types';

export const pro: Track[] = [
	{
		slug: 'security',
		num: '14',
		name: 'Security',
		kicker: 'Trust & safety',
		subtitle: 'The habit that makes you trustworthy with real data.',
		lede: 'Organizations do not hand sensitive data to people who “probably” write secure code. Learn the attacks and the defences until protecting user data is a reflex.',
		job: 'Any role touching users, payments, records or private data expects OWASP basics. Being the junior who asks “who is allowed to see this?” gets you noticed.',
		code: {
			label: 'specimen.sql',
			lines: [
				'-- the wrong way (injectable)',
				'"SELECT * FROM users WHERE email = \'" + $email + "\'"',
				'',
				'-- the right way: prepared statements',
				'SELECT * FROM users WHERE email = $1',
			],
		},
		steps: [
			{
				title: 'Server-side validation',
				body: 'Never trust the client. Validate type, length, range and format on the server; reject, do not silently sanitise.',
			},
			{
				title: 'The OWASP Top 10',
				body: 'Access control, injection, XSS, CSRF, misconfiguration, secrets exposure, insecure auth. One page each on OWASP, plus the matching PortSwigger labs.',
			},
			{
				title: 'Passwords & sessions',
				body: 'password_hash() in PHP, bcrypt or argon2id elsewhere; sessions in HttpOnly, Secure, SameSite cookies; no passwords in logs.',
			},
			{
				title: 'Least privilege & audit',
				body: 'RBAC (admin, staff, student) enforced on the server, an audit log of who changed what and when, and backups you have restored once.',
			},
		],
		tips: [
			'Write the threat model for your project: what is the worst thing someone could do here?',
			'Parameterised queries everywhere — SQL injection still causes real breaches.',
			'Escape output on the way out (Blade {{ }}, htmlspecialchars) — never trust user text.',
			'Secrets live in .env and never in git. Rotate a leaked key instead of deleting the commit.',
			'Add a login rate limit and lockout — and check access control on every single route.',
		],
		traps: [
			'Thinking “I write simple apps, I do not need security.” Simple apps leak the most data.',
			'Only hiding the admin page with CSS or JavaScript — the server must enforce the check.',
		],
		build: 'Add security to your capstone: role policies, audit log, rate limiting, escaped output, validation — then run five PortSwigger labs against a local copy.',
		proof: 'Write a short SECURITY.md in the repo: what you tested for and what you fixed.',
		sources: [
			{
				label: 'OWASP Top 10',
				href: 'https://owasp.org/www-project-top-ten/',
				note: 'The ten risks every developer must know — start with Broken Access Control.',
				tag: 'Docs',
			},
			{
				label: 'OWASP Cheat Sheet Series',
				href: 'https://cheatsheetseries.owasp.org/',
				note: 'Recipes: passwords, sessions, input validation, and more.',
				tag: 'Reference',
			},
			{
				label: 'PortSwigger Web Security Academy',
				href: 'https://portswigger.net/web-security',
				note: 'Free labs where you actually attack vulnerable apps. Do the apprentice labs.',
				tag: 'Labs',
			},
			{
				label: 'OWASP Juice Shop',
				href: 'https://owasp.org/www-project-juice-shop/',
				note: 'A deliberately insecure app to practise on locally.',
				tag: 'Labs',
			},
			{
				label: 'MDN — Web security',
				href: 'https://developer.mozilla.org/en-US/docs/Web/Security',
				note: 'XSS, CSRF and CORS explained from the browser side.',
				tag: 'Docs',
			},
			{
				label: 'Paragon Initiative blog',
				href: 'https://paragonie.com/blog',
				note: 'Sharp, practical writing on PHP and application security.',
				tag: 'Blog',
			},
		],
	},
	{
		slug: 'deploy',
		num: '15',
		name: 'Linux & Deploy',
		kicker: 'Ops',
		subtitle: 'Where your app actually lives.',
		lede: 'Production is a Linux machine you are not sitting in front of. Learning the terminal, servers and deployment turns “works on my machine” into “it is live, here is the link”.',
		job: 'The gap between graduates who can deploy and those who cannot is enormous. OJT supervisors notice immediately when you can SSH in, read a log and bring a site back up.',
		code: {
			label: 'specimen.sh',
			lines: [
				'ssh deploy@your-server',
				'sudo systemctl status php8.4-fpm nginx',
				'tail -n 50 /var/log/nginx/error.log',
				'php artisan migrate --force',
			],
		},
		steps: [
			{
				title: 'Terminal survival',
				body: 'ls, cd, cp, mv, rm, cat, less, grep, find, file permissions, users, environment variables. MIT Missing Semester is gold.',
			},
			{
				title: 'Static deploy first',
				body: 'Your HTML/CSS/JS sites go on GitHub Pages. Every project should have a live URL from now on.',
			},
			{
				title: 'A real server',
				body: 'Nginx or Apache with PHP-FPM (or Node), HTTPS via Let’s Encrypt, DNS records, .env on the server, queue workers and cron.',
			},
			{
				title: 'Keep it alive',
				body: 'Backups and a tested restore, logs, uptime checks, APP_DEBUG=false, a deploy script or CI, and a rollback plan.',
			},
		],
		tips: [
			'If you cannot explain every line of your deploy steps, you do not control the server yet.',
			'Read logs before changing code. Most “works locally” problems are environment differences.',
			'Use SSH keys, never passwords; set key permissions to 600.',
			'Automate one thing per week: first pull and build, then tests, then backups.',
			'Learn a little Docker: “runs anywhere” fixes the “but it worked on my machine” class of bugs.',
		],
		traps: [
			'Using the root account for everything. Use a normal user and sudo.',
			'Setting APP_DEBUG=true on a live site — you are leaking secrets in error pages.',
		],
		build: 'Deploy your capstone to a real host with a domain or free subdomain, HTTPS, backups and a documented rollback.',
		proof: 'README includes the live URL, an architecture sketch and “how to redeploy in three steps”.',
		sources: [
			{
				label: 'MIT — Missing Semester',
				href: 'https://missing.csail.mit.edu/',
				note: 'The terminal, Git, debugging and shell — what school skips.',
				tag: 'Course',
			},
			{
				label: 'The Linux Command Line (free)',
				href: 'https://linuxcommand.org/tlcl.php',
				note: 'A calm, complete book for terminal skills.',
				tag: 'Book',
			},
			{
				label: 'Linux Journey',
				href: 'https://linuxjourney.com/',
				note: 'Bite-size interactive lessons from beginner to sysadmin.',
				tag: 'Practice',
			},
			{
				label: 'DigitalOcean Tutorials',
				href: 'https://www.digitalocean.com/community/tutorials',
				note: 'The best free guides for Nginx, SSL, users and backups.',
				tag: 'Docs',
			},
			{
				label: 'The Twelve-Factor App',
				href: 'https://12factor.net/',
				note: 'How to build apps that deploy cleanly.',
				tag: 'Book',
			},
			{
				label: 'Nginx Docs',
				href: 'https://nginx.org/en/docs/',
				note: 'Config reference for the most common web server.',
				tag: 'Reference',
			},
			{
				label: 'GitHub Pages Docs',
				href: 'https://docs.github.com/en/pages',
				note: 'The free home for your static projects.',
				tag: 'Docs',
			},
		],
	},
	{
		slug: 'career',
		num: '16',
		name: 'Jobs & OJT',
		kicker: 'Career',
		subtitle: 'Turn skills into an offer — or an internship that starts your career.',
		lede: 'Getting hired as a junior is a different game from learning to code. It rewards proof, communication and the habit of finishing things. Do the work on this page in your final year, not the night before.',
		job: 'Your OJT application and first job revolve around three questions: what can you prove, what can you explain, and can you learn safely? Build evidence for all three.',
		code: {
			label: 'specimen.txt',
			lines: [
				'PINNED REPOS',
				'  1. portfolio        live link + README + screenshots',
				'  2. records-system   Laravel 13 + MySQL + Pest + deploy',
				'  3. second-project   smaller, but finished and live',
				'',
				'RESUME  one page · projects with links · skills you can defend',
			],
		},
		steps: [
			{
				title: 'Proof over claims',
				body: 'Pin three repos: portfolio, a full-stack capstone (auth + database + tests + deploy), and a smaller finished project. Every README: what it is, stack, how to run, screenshots, what you learned.',
			},
			{
				title: 'Read the market',
				body: 'Open twenty local OJT and job posts; list the skills that keep appearing. Learn what is missing and honestly mark the rest as “currently learning”.',
			},
			{
				title: 'Practise explaining',
				body: 'A three-minute demo of your project without notes; a thirty-second answer for “why Laravel or React?”; one bug you fixed and how you found it. Do a mock interview with a classmate.',
			},
			{
				title: 'Interview basics',
				body: 'Three or four easy LeetCode problems a week (arrays, strings, maps, Big-O), plus fundamentals: HTTP, SQL joins, sessions, Git, OOP. CS50x fills any gaps in CS basics.',
			},
		],
		tips: [
			'Recruiters spend ninety seconds on your CV and GitHub. Top of CV: name, role you want, contact links, two or three projects with links.',
			'One finished, deployed project beats five tutorial clones.',
			'Write two or three short notes — “How I fixed an N+1 query” — writing proves understanding.',
			'Use AI to review your work, never to pretend in an interview or on a task you cannot explain.',
			'Send a short thank-you message after every interview or OJT call — few people do.',
		],
		traps: [
			'Collecting certificates instead of shipping projects.',
			'Copying AI answers into tasks you cannot explain. Interviewers find out in two questions.',
		],
		build: 'A one-page résumé, a polished GitHub profile and a portfolio with your capstone live. Do one mock interview out loud.',
		proof: 'Send ten honest applications; note each rejection and one thing you changed after it.',
		sources: [
			{
				label: 'CS50x — Harvard (free)',
				href: 'https://cs50.harvard.edu/x/',
				note: 'The best free CS fundamentals course for IT graduates.',
				tag: 'Course',
			},
			{
				label: 'NeetCode Roadmap',
				href: 'https://neetcode.io/roadmap',
				note: 'Ordered algorithm practice — three or four easy problems a week is enough.',
				tag: 'Practice',
			},
			{
				label: 'System Design Primer',
				href: 'https://github.com/donnemartin/system-design-primer',
				note: 'Big-picture concepts to skim in your final year.',
				tag: 'Book',
			},
			{
				label: 'Refactoring Guru',
				href: 'https://refactoring.guru/',
				note: 'Code smells and design patterns in human language.',
				tag: 'Book',
			},
			{
				label: 'A Philosophy of Software Design',
				href: 'https://web.stanford.edu/~ouster/cgi-bin/book.php',
				note: 'Short, opinionated, the best “senior thinking” primer.',
				tag: 'Book',
			},
			{
				label: 'How to Ask Questions the Smart Way',
				href: 'http://www.catb.org/~esr/faqs/smart-questions.html',
				note: 'The skill every senior uses daily.',
				tag: 'Essay',
			},
		],
	},
];
