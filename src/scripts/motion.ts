/**
 * Motion layer — tiny, dependency-free, progressive enhancement.
 *   - Without JS, nothing is hidden and the code specimen shows in full.
 *   - With prefers-reduced-motion, all animation is skipped.
 *   - Only transform / opacity animate, so it stays smooth on Android.
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Header state + reading progress (functional; runs either way) ───────── */
const header = document.querySelector<HTMLElement>('.site-header');
const progressBar = document.getElementById('scroll-progress');

let ticking = false;
const onScroll = () => {
	ticking = false;
	const y = window.scrollY;
	if (header) header.toggleAttribute('data-scrolled', y > 12);
	if (progressBar) {
		const max = document.documentElement.scrollHeight - window.innerHeight;
		const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
		progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
	}
};

const requestScrollUpdate = () => {
	if (ticking) return;
	ticking = true;
	requestAnimationFrame(onScroll);
};

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate, { passive: true });
onScroll();

/* ── Everything below is skipped for reduced-motion users ────────────────── */
if (!reduceMotion) {
	const root = document.documentElement;

	// Stagger groups: every child of [data-reveal-group] becomes a reveal item.
	document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
		Array.from(group.children).forEach((child, index) => {
			const el = child as HTMLElement;
			if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
			if (!el.style.getPropertyValue('--reveal-delay')) {
				el.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 65}ms`);
			}
		});
	});

	root.classList.add('js-motion');

	const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

	if (!('IntersectionObserver' in window)) {
		revealTargets.forEach((el) => el.classList.add('is-in'));
	} else {
		const revealObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					(entry.target as HTMLElement).classList.add('is-in');
					revealObserver.unobserve(entry.target);
				});
			},
			{ rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
		);
		revealTargets.forEach((el) => revealObserver.observe(el));
	}

	/* ── Typewriter for the code specimen ─────────────────────────────────── */
	const typewriters = Array.from(document.querySelectorAll<HTMLElement>('[data-typewriter]'));

	const typeInto = (el: HTMLElement) => {
		const full = el.dataset.typewriter ?? '';
		if (!full) return;
		const duration = Math.min(1700, Math.max(650, full.length * 9));
		const started = performance.now();
		const step = (now: number) => {
			const p = Math.min(1, (now - started) / duration);
			el.textContent = full.slice(0, Math.ceil(full.length * p));
			if (p < 1) requestAnimationFrame(step);
			else el.textContent = full;
		};
		requestAnimationFrame(step);
	};

	if (typewriters.length > 0) {
		// Clear only once JS+motion is confirmed; without JS the text is already there.
		typewriters.forEach((el) => {
			el.textContent = '';
		});

		const startWhenVisible = (el: HTMLElement) => {
			if (!('IntersectionObserver' in window)) {
				typeInto(el);
				return;
			}
			const io = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (!entry.isIntersecting) return;
						io.disconnect();
						typeInto(el);
					});
				},
				{ threshold: 0.35 },
			);
			io.observe(el);
		};

		typewriters.forEach(startWhenVisible);
	}

	/* ── Centre the active track chip in the mobile scroll row ────────────── */
	const activeChip = document.querySelector<HTMLElement>('[data-chip][aria-current="page"]');
	const chipRow = activeChip?.closest<HTMLElement>('.no-scrollbar');
	if (activeChip && chipRow) {
		const target = activeChip.offsetLeft - chipRow.clientWidth / 2 + activeChip.clientWidth / 2;
		chipRow.scrollLeft = Math.max(0, target);
	}
}
