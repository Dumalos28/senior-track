/**
 * "Started" progress — stored in localStorage only. No accounts, no network.
 * Works with multiple tabs and updates the sidebar, bar and toggle button.
 */
const KEY = 'senior-track:progress:v1';

type State = Record<string, boolean>;

const root = document.querySelector<HTMLElement>('[data-progress-total]');
const total = root ? Number(root.dataset.progressTotal || 0) : 0;

const toggle = document.querySelector<HTMLButtonElement>('[data-track-toggle]');
const dots = Array.from(document.querySelectorAll<HTMLElement>('[data-track-dot]'));
const validSlugs = new Set(dots.map((dot) => dot.dataset.trackDot ?? '').filter(Boolean));

function readState(): State {
	try {
		const parsed = JSON.parse(localStorage.getItem(KEY) ?? '{}') as unknown;
		if (!parsed || typeof parsed !== 'object') return {};
		return Object.fromEntries(
			Object.entries(parsed as Record<string, unknown>).filter(
				([key, value]) => validSlugs.has(key) && value === true,
			),
		) as State;
	} catch {
		return {};
	}
}

let state: State = readState();

function save() {
	try {
		localStorage.setItem(KEY, JSON.stringify(state));
	} catch {
		/* Private mode / storage blocked: the toggle still works for this page view. */
	}
}

function paint() {
	const started = Array.from(validSlugs).filter((slug) => state[slug] === true).length;

	document.querySelectorAll<HTMLElement>('[data-progress-count]').forEach((el) => {
		el.textContent = String(started);
	});

	const fill = document.querySelector<HTMLElement>('[data-progress-fill]');
	if (fill) fill.style.width = total > 0 ? `${(started / total) * 100}%` : '0%';

	const bar = document.querySelector<HTMLElement>('[data-progressbar]');
	if (bar) bar.setAttribute('aria-valuenow', String(started));

	dots.forEach((dot) => {
		const slug = dot.dataset.trackDot ?? '';
		if (state[slug]) dot.setAttribute('data-on', '');
		else dot.removeAttribute('data-on');
	});

	if (toggle) {
		const slug = toggle.dataset.trackToggle ?? '';
		const name = toggle.dataset.trackName ?? 'this track';
		const on = state[slug] === true;
		toggle.setAttribute('aria-pressed', String(on));
		toggle.setAttribute('aria-label', on ? `${name} marked as started. Click to undo.` : `Mark ${name} as started`);
		const label = toggle.querySelector<HTMLElement>('[data-progress-label]');
		if (label) label.textContent = on ? 'Started — keep going' : `Mark ${name} as started`;
	}
}

if (toggle) {
	toggle.addEventListener('click', () => {
		const slug = toggle.dataset.trackToggle ?? '';
		if (!slug) return;
		if (state[slug]) delete state[slug];
		else state[slug] = true;
		save();
		paint();

		toggle.classList.remove('pulse');
		// Force reflow so the animation can restart on rapid clicks.
		void toggle.offsetWidth;
		toggle.classList.add('pulse');
	});
}

// Keep multiple tabs in sync.
window.addEventListener('storage', (event) => {
	if (event.key !== KEY) return;
	state = readState();
	paint();
});

paint();
