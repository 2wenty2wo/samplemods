/**
 * Svelte action: light the 4x4 pads (`.logo-cell`) inside `node` in a colour sweep
 * when the pointer arrives (or keyboard focus lands). The sweep always runs to the
 * end, even if the pointer leaves halfway; a new one can start once it's done.
 * The animation itself is `logo-wave` in app.css (skipped for reduced motion).
 * @param {HTMLElement} node
 */
export function padSweep(node) {
	let left = 0;
	const start = () => {
		if (left) return;
		left = node.querySelectorAll('.logo-cell').length;
		node.classList.add('pad-sweep');
		// Reduced motion: no animation runs, so no animationend; reset right away.
		if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) stop();
	};
	const stop = () => {
		left = 0;
		node.classList.remove('pad-sweep');
	};
	/** @param {AnimationEvent} e */
	const end = (e) => {
		if (e.animationName === 'logo-wave' && left && --left === 0) stop();
	};
	node.addEventListener('pointerenter', start);
	node.addEventListener('focusin', start);
	node.addEventListener('animationend', end);
	return {
		destroy() {
			node.removeEventListener('pointerenter', start);
			node.removeEventListener('focusin', start);
			node.removeEventListener('animationend', end);
		}
	};
}
