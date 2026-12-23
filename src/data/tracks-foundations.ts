import type { Track } from './types';

export const foundations: Track[] = [
	{
		slug: 'html',
		num: '01',
		name: 'HTML',
		kicker: 'Structure',
		subtitle: 'Structure first — everything else is decoration.',
		lede: 'HTML is the skeleton of every page, every email and every app screen. Learn it properly once and CSS and JavaScript become a hundred times easier.',
		job: 'Every OJT and junior role assumes you can write clean, semantic HTML without thinking. It is the first thing a reviewer sees in your markup.',
		code: {
			label: 'specimen.html',
			lines: [
				'<main id="main">',
				'  <h1>Learn the rules first.</h1>',
				'  <p class="lede">Then break them on purpose.</p>',
				'</main>',
			],
		},
		steps: [
			{
				title: 'Elements & document anatomy',
				body: 'One <h1> per page, landmarks (header, nav, main, footer), lists, links, images with real alt text. Read MDN’s HTML pages rather than summaries.',
			},
			{
				title: 'Forms, labels & buttons',
				body: 'Every input gets a <label for>. Know the common input types, required, name, and how a form actually submits data.',
			},
			{
				title: 'Semantics & accessibility',
				body: 'Headings in order, buttons for actions, links for navigation, visible keyboard focus. Run the W3C validator on every page you build.',
			},
			{
				title: 'Read other sites',
				body: 'Right-click → View Page Source on sites you admire. Borrow structure ideas into your own files — never whole pages.',
			},
		],
		tips: [
			'Write the content first, tags second. Empty files are what cause blank-mind syndrome.',
			'No div soup: if a tag exists for the meaning, use that tag.',
			'Validate with validator.w3.org before blaming your CSS.',
			'Open DevTools → Elements on day two. It is your X-ray.',
			'Boring, tidy HTML makes accessible, fast, findable sites.',
		],
		traps: [
			'Memorising every tag. Learn the 25 you use; look the rest up on MDN.',
			'Jumping to a CSS framework before you can structure a page in plain HTML.',
		],
		build: 'Rebuild a real page you like — header, hero, three cards, contact form — in plain HTML, starting from a blank file.',
		proof: 'Put it on GitHub Pages and link it in a one-paragraph README.',
		sources: [
			{
				label: 'MDN — Learn web development',
				href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
				note: 'The reference path. Read the HTML modules in order: structure, text, links, images, forms, tables.',
				tag: 'Docs',
			},
			{
				label: 'web.dev — Learn HTML',
				href: 'https://web.dev/learn/html',
				note: 'Short lessons with live demos and quizzes. Do a lesson, then type its example into your own file.',
				tag: 'Course',
			},
			{
				label: 'MDN — HTML element reference',
				href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element',
				note: 'When you forget what a tag does or what attributes it accepts.',
				tag: 'Reference',
			},
			{
				label: 'W3C Markup Validator',
				href: 'https://validator.w3.org/',
				note: 'Paste your HTML or upload the file: it finds nesting and syntax mistakes instantly.',
				tag: 'Tool',
			},
			{
				label: 'freeCodeCamp — Responsive Web Design',
				href: 'https://www.freecodecamp.org/learn',
				note: 'Hands-on drills if you need repetition to make basic structure stick.',
				tag: 'Practice',
			},
		],
	},
	{
		slug: 'css',
		num: '02',
		name: 'CSS',
		kicker: 'Layout & taste',
		subtitle: 'Layout, rhythm, and taste you can defend.',
		lede: 'CSS is where a page stops looking like a form and starts looking designed. Learn the box model, Flexbox and Grid for real, then develop taste by rebuilding work you love.',
		job: 'Job posts say “HTML5/CSS3”, but they mean: can you build a responsive layout without fighting it? That is a standard screening test in OJT interviews.',
		code: {
			label: 'specimen.css',
			lines: [
				':root { --paper: #f3efe4; --signal: #c43d12; }',
				'.hero h1 {',
				'  font-size: clamp(2.8rem, 7.4vw, 6.4rem);',
				'  line-height: 0.92;',
				'}',
			],
		},
		steps: [
			{
				title: 'The fundamentals',
				body: 'Selectors, specificity, cascade, inheritance, box model, display, colours, typography, borders, spacing.',
			},
			{
				title: 'Flexbox, then Grid',
				body: 'Flexbox for rows of things, Grid for page structure. Build a responsive card grid and a navbar from scratch.',
			},
			{
				title: 'Responsive & fluid',
				body: 'Mobile-first media queries, clamp() type, fluid spacing, max-width in ch units for reading, responsive images.',
			},
			{
				title: 'Taste & tokens',
				body: 'Pick one palette and two typefaces. Store colour, spacing and type as CSS custom properties. Copy good designs to learn rhythm.',
			},
		],
		tips: [
			'One page, one idea: a single accent colour and a strict type scale beat decoration.',
			'Mobile-first: write the small-screen layout first, then widen it.',
			'Ten minutes a day editing styles live in DevTools is the fastest CSS lesson on earth.',
			'Read this site’s source: every colour and font is a token defined at the top of one file.',
			'Stuck on layout? Give every box a temporary outline and look at what is actually happening.',
		],
		traps: [
			'!important and endless overrides — the sign you do not understand specificity yet.',
			'Installing Tailwind before you can centre a div and build a three-column grid in plain CSS.',
		],
		build: 'Rebuild one design you genuinely like (try a free Frontend Mentor challenge) with no framework — clean at 360px and 1440px.',
		proof: 'Publish it; write five lines in the README about your palette, type scale and grid choices.',
		sources: [
			{
				label: 'web.dev — Learn CSS',
				href: 'https://web.dev/learn/css',
				note: 'A structured, interactive course covering the box model, selectors, layout and colour.',
				tag: 'Course',
			},
			{
				label: 'MDN — CSS reference',
				href: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
				note: 'Every property and value, with examples and live “Try it” editors.',
				tag: 'Reference',
			},
			{
				label: 'Kevin Powell — YouTube',
				href: 'https://www.youtube.com/@KevinPowell',
				note: 'The clearest explanations of Flexbox, Grid and responsive design you will find.',
				tag: 'Video',
			},
			{
				label: 'Flexbox Froggy',
				href: 'https://flexboxfroggy.com/',
				note: 'Fifteen minutes of play to make Flexbox muscle memory.',
				tag: 'Practice',
			},
			{
				label: 'Grid Garden',
				href: 'https://cssgridgarden.com/',
				note: 'The same trick for CSS Grid — plant your grid properties until it clicks.',
				tag: 'Practice',
			},
			{
				label: 'Every Layout',
				href: 'https://every-layout.dev/',
				note: 'Layout patterns that scale — come back once you are comfortable with Flexbox and Grid.',
				tag: 'Book',
			},
		],
	},
	{
		slug: 'javascript',
		num: '03',
		name: 'JavaScript',
		kicker: 'The language',
		subtitle: 'The language that runs everywhere — and the one that actually matters.',
		lede: 'JavaScript is the only language every browser understands, and it also runs servers, CLIs and mobile apps. Learn the core language without a framework breathing down your neck.',
		job: 'Almost every IT job asks for JavaScript — front-end, back-end or QA. Interviewers ask you to explain arrays, objects, functions and async, not your framework’s hooks.',
		code: {
			label: 'specimen.js',
			lines: [
				'const stack = ["HTML", "CSS", "JS"];',
				'for (const item of stack) {',
				'  console.log(`Learn ${item}`);',
				'}',
			],
		},
		steps: [
			{
				title: 'Core language',
				body: 'Variables, types, conditions, loops, functions, arrays and objects. Type every example from javascript.info by hand.',
			},
			{
				title: 'The DOM',
				body: 'querySelector, addEventListener, classList, textContent, forms. Make a page react to a user without any library.',
			},
			{
				title: 'Async & APIs',
				body: 'Callbacks → promises → async/await, fetch, JSON, error handling. Render results from a public API into your page.',
			},
			{
				title: 'Debug for real',
				body: 'Console, breakpoints in DevTools Sources, reading a stack trace. Ten minutes learning breakpoints saves hours later.',
			},
		],
		tips: [
			'Build five small things instead of watching one ten-hour course: toggle, counter, quiz, to-do, API viewer.',
			'When a bug appears, reproduce it in the smallest possible file first.',
			'Read the error message all the way through; line numbers are your friends.',
			'Before AI: spend 30 minutes with the docs and DevTools. If you still use AI, never keep a line you cannot explain.',
			'Vanilla JS first. Frameworks are opinions; the language is the constant.',
		],
		traps: [
			'Tutorial hell: copying code you could not write again from a blank file.',
			'Reaching for a framework, a bundler and forty packages before you understand functions and arrays.',
		],
		build: 'A single-page app with a dark-mode toggle, a to-do list saved to localStorage, and a GitHub-repo viewer using fetch.',
		proof: 'Deploy it to GitHub Pages and write a README explaining two bugs you fixed.',
		sources: [
			{
				label: 'javascript.info',
				href: 'https://javascript.info/',
				note: 'The best written JavaScript course. Read it and type every example yourself.',
				tag: 'Course',
			},
			{
				label: 'MDN — JavaScript Guide',
				href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
				note: 'The language reference from A to Z, with runnable examples.',
				tag: 'Docs',
			},
			{
				label: 'Eloquent JavaScript',
				href: 'https://eloquentjavascript.net/',
				note: 'Free book. Do the exercises — they are the entire point.',
				tag: 'Book',
			},
			{
				label: 'JavaScript30',
				href: 'https://javascript30.com/',
				note: 'Thirty small vanilla-JS builds. Perfect right after the basics.',
				tag: 'Practice',
			},
			{
				label: 'Exercism — JavaScript',
				href: 'https://exercism.org/tracks/javascript',
				note: 'Small exercises with real human feedback on your code.',
				tag: 'Practice',
			},
		],
	},
	{
		slug: 'typescript',
		num: '04',
		name: 'TypeScript',
		kicker: 'Type safety',
		subtitle: 'JavaScript with a spine — after JavaScript makes sense.',
		lede: 'TypeScript adds a type checker to JavaScript so mistakes show up in your editor instead of in production. Most framework-scale codebases in 2026 are written in TypeScript.',
		job: '“TypeScript preferred” appears in most modern job posts. Teams want someone who can shape data and function signatures so the next developer cannot misuse them.',
		code: {
			label: 'specimen.ts',
			lines: [
				'type Step = { title: string; done: boolean };',
				'const steps: Step[] = [',
				'  { title: "Learn JS first", done: true },',
				'];',
			],
		},
		steps: [
			{
				title: 'Only after JavaScript fundamentals',
				body: 'Do not start here in week one. Finish the JavaScript basics first — TypeScript is JavaScript plus type annotations.',
			},
			{
				title: 'Types in practice',
				body: 'Primitives, arrays, objects, functions, unions, optional fields, type vs interface, unknown vs any, narrowing.',
			},
			{
				title: 'Strict mode & tooling',
				body: 'tsconfig with strict: true, the TypeScript Playground, running tsc --noEmit, then typing a small JS project end to end.',
			},
			{
				title: 'Generics last',
				body: 'Learn generics after you have felt the pain they solve. Read the TypeScript Handbook slowly, a section at a time.',
			},
		],
		tips: [
			'Prefer unknown to any; every any is a hole in the net.',
			'Let TypeScript infer simple types; annotate function parameters and return shapes.',
			'Types vanish at runtime — validate real user input at the boundary.',
			'Search the exact error code and message; TypeScript usually tells you the why.',
			'A typed codebase is how seniors make mistakes impossible for the next person.',
		],
		traps: [
			'Fighting the compiler with as casts instead of fixing the type.',
			'Starting with generics and advanced patterns — nobody needs them in week one.',
		],
		build: 'Convert your JavaScript lab project to TypeScript with strict: true and zero any.',
		proof: 'Push the before and after; note in the README which type errors TypeScript caught for you.',
		sources: [
			{
				label: 'TypeScript Handbook',
				href: 'https://www.typescriptlang.org/docs/handbook/intro.html',
				note: 'Official, short and well-written. Start with “Everyday Types”.',
				tag: 'Docs',
			},
			{
				label: 'TypeScript Playground',
				href: 'https://www.typescriptlang.org/play',
				note: 'Try types instantly in the browser and see the compiled JavaScript.',
				tag: 'Tool',
			},
			{
				label: 'TypeScript for JS Programmers',
				href: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
				note: 'The five-minute mental model shift from JavaScript.',
				tag: 'Docs',
			},
			{
				label: 'Total TypeScript — Beginner Tutorial',
				href: 'https://www.totaltypescript.com/tutorials/beginners-typescript',
				note: 'Free, exercise-driven interactive tutorial with instant feedback.',
				tag: 'Practice',
			},
			{
				label: 'Exercism — TypeScript',
				href: 'https://exercism.org/tracks/typescript',
				note: 'Guided practice with mentoring once the basics feel familiar.',
				tag: 'Practice',
			},
		],
	},
	{
		slug: 'git',
		num: '05',
		name: 'Git & GitHub',
		kicker: 'Version control',
		subtitle: 'If it is not committed, it did not happen.',
		lede: 'Git records every change so you can experiment without fear and prove your work to anyone. GitHub is where employers, classmates and OJT supervisors actually look.',
		job: 'Recruiters and OJT coordinators open your GitHub profile before your résumé. A real commit history and clean READMEs are worth more than a stack of certificates.',
		code: {
			label: 'specimen.sh',
			lines: [
				'git add .',
				'git commit -m "Add contact form with validation"',
				'git push origin main',
			],
		},
		steps: [
			{
				title: 'The core loop',
				body: 'init, status, add, commit, diff, log, push, pull. Commit early, commit often, write messages that explain the why.',
			},
			{
				title: 'Branches & pull requests',
				body: 'One branch per feature; open a pull request even on solo projects; write a PR description a reviewer would thank you for.',
			},
			{
				title: 'Working with GitHub',
				body: 'A README with screenshots and how to run it, a .gitignore, GitHub Pages for static sites, Actions for checks.',
			},
			{
				title: 'When it goes wrong',
				body: 'Learn git restore, git revert and git stash — the recovery trio — before you ever need them.',
			},
		],
		tips: [
			'Never commit .env files, API keys or passwords. Once pushed, treat a secret as leaked.',
			'One commit equals one idea. “fix stuff” is not a commit message.',
			'A README with a screenshot, the stack and how to run it is half the project’s value.',
			'Push daily. A steady contribution history is honest proof of habit.',
			'Small, frequent commits make bugs easy to find later.',
		],
		traps: [
			'Memorising fifty commands. You need about eight daily plus three for emergencies.',
			'Learning rebase before you have ever resolved a merge conflict.',
		],
		build: 'Turn your lab projects into a GitHub repository with a real README, a .gitignore and GitHub Pages enabled.',
		proof: 'Pin three repos with live links; archive the junk ones.',
		sources: [
			{
				label: 'Pro Git (free book)',
				href: 'https://git-scm.com/book/en/v2',
				note: 'The definitive guide. Read chapters 1–3 and keep it bookmarked.',
				tag: 'Book',
			},
			{
				label: 'Learn Git Branching',
				href: 'https://learngitbranching.js.org/',
				note: 'Interactive branch practice in the browser — the fastest way to understand branches.',
				tag: 'Practice',
			},
			{
				label: 'GitHub Skills',
				href: 'https://skills.github.com/',
				note: 'Small official labs: pull requests, Actions, Pages.',
				tag: 'Practice',
			},
			{
				label: 'GitHub Docs — Get started',
				href: 'https://docs.github.com/en/get-started',
				note: 'The reference for everything GitHub does.',
				tag: 'Docs',
			},
			{
				label: 'Oh Shit, Git!?!',
				href: 'https://ohshitgit.com/',
				note: 'How to escape the mistakes everyone makes.',
				tag: 'Reference',
			},
			{
				label: 'Conventional Commits',
				href: 'https://www.conventionalcommits.org/',
				note: 'A tidy commit-message convention real teams use.',
				tag: 'Reference',
			},
		],
	},
];
