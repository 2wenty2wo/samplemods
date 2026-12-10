<script>
	/**
	 * Shared recessed rocker (homepage FIRMWARE control).
	 * @typedef {{ value: string, label: string, count?: number | null, lit: string }} RockerOption
	 */

	/** @type {{
	 *   options: RockerOption[],
	 *   value?: string,
	 *   ariaLabel: string,
	 *   onChange?: (next: string) => void
	 * }} */
	let {
		options,
		value = $bindable(''),
		ariaLabel,
		onChange
	} = $props();

	/** @type {HTMLDivElement | null} */
	let rockerEl = $state(null);
	let pillX = $state(0);
	let pillW = $state(0);
	/** Pill measured and painted; button active fill hands off to the pill. */
	let pillReady = $state(false);
	/** Transitions enabled only after the first correct position (no load slide). */
	let pillAnimate = $state(false);

	const pillLit = $derived(
		options.find((opt) => opt.value === value)?.lit ?? 'var(--mpc-btn-orange)'
	);

	function measurePill() {
		const rocker = rockerEl;
		if (!rocker) return;
		const active = rocker.querySelector('.rocker-btn[aria-pressed="true"]');
		if (!(active instanceof HTMLElement)) return;
		pillX = active.offsetLeft;
		pillW = active.offsetWidth;
	}

	/** @param {string} next */
	function pick(next) {
		value = next;
		onChange?.(next);
	}

	$effect(() => {
		value;
		options;
		const rocker = rockerEl;
		if (!rocker) return;

		const id = requestAnimationFrame(() => {
			measurePill();
			if (!pillReady) {
				pillReady = true;
				requestAnimationFrame(() => {
					pillAnimate = true;
				});
			}
		});
		return () => cancelAnimationFrame(id);
	});

	$effect(() => {
		const rocker = rockerEl;
		if (!rocker || typeof ResizeObserver === 'undefined') return;

		const ro = new ResizeObserver(() => measurePill());
		ro.observe(rocker);
		for (const btn of rocker.querySelectorAll('.rocker-btn')) {
			ro.observe(btn);
		}
		return () => ro.disconnect();
	});
</script>

<div
	class="rocker"
	class:pill-ready={pillReady}
	bind:this={rockerEl}
	role="group"
	aria-label={ariaLabel}
>
	<span
		class="rocker-pill"
		class:animate={pillAnimate}
		style="--btn-lit: {pillLit}; transform: translateX({pillX}px); width: {pillW}px;"
		aria-hidden="true"
	></span>
	{#each options as opt (opt.value)}
		<button
			type="button"
			class="rocker-btn"
			style="--btn-lit: {opt.lit}"
			aria-pressed={value === opt.value}
			onclick={() => pick(opt.value)}
		>
			<span>{opt.label}</span>
			{#if opt.count != null}
				<span class="r-count">{opt.count}</span>
			{/if}
		</button>
	{/each}
</div>

<style>
	.rocker {
		position: relative;
		display: inline-flex;
		align-items: stretch;
		min-height: 36px;
		background: #14161c;
		padding: 3px;
		border-radius: 5px;
		border: 1.5px solid #282b34;
		box-shadow: inset 0 1px 3px rgb(0 0 0 / 0.75);
		gap: 2px;
	}

	.rocker-pill {
		position: absolute;
		top: 3px;
		bottom: 3px;
		left: 0;
		z-index: 0;
		border-radius: 3px;
		background-color: var(--btn-lit, var(--mpc-btn-orange));
		box-shadow: 0 0 8px color-mix(in srgb, var(--btn-lit, var(--mpc-btn-orange)) 55%, transparent);
		pointer-events: none;
		opacity: 0;
	}

	.rocker.pill-ready .rocker-pill {
		opacity: 1;
	}

	.rocker-pill.animate {
		transition:
			transform 220ms var(--ease-out),
			width 220ms var(--ease-out),
			background-color 180ms var(--ease-out),
			box-shadow 180ms var(--ease-out);
	}

	@media (prefers-reduced-motion: reduce) {
		.rocker-pill.animate {
			transition:
				background-color 140ms ease,
				box-shadow 140ms ease;
		}
	}

	.rocker-btn {
		position: relative;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		border: none;
		background: transparent;
		color: #c5cad6;
		font-family: var(--font-sans);
		font-size: 0.71rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		padding: 0.32rem 0.58rem;
		border-radius: 3px;
		cursor: pointer;
		white-space: nowrap;
		transition:
			background 100ms ease,
			color 140ms ease,
			box-shadow 100ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.rocker-btn:hover {
			color: #ffffff;
			background: rgb(255 255 255 / 0.06);
		}
	}

	.rocker-btn:focus-visible {
		outline: 2px solid var(--mpc-focus-ring);
		outline-offset: 1px;
		box-shadow: none;
	}

	.rocker-btn .r-count {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		font-weight: 700;
		line-height: 1;
		opacity: 0.75;
		padding: 0.1rem 0.28rem;
		border-radius: 2px;
		background: rgb(255 255 255 / 0.08);
	}

	/* Static active fill until the sliding pill is measured (SSR / first paint). */
	.rocker:not(.pill-ready) .rocker-btn[aria-pressed='true'] {
		background: var(--btn-lit, var(--mpc-btn-orange));
		color: var(--mpc-pad-text);
		box-shadow: 0 0 8px color-mix(in srgb, var(--btn-lit, var(--mpc-btn-orange)) 55%, transparent);
	}

	.rocker.pill-ready .rocker-btn[aria-pressed='true'] {
		background: transparent;
		color: var(--mpc-pad-text);
		box-shadow: none;
	}

	.rocker.pill-ready .rocker-btn[aria-pressed='true']:hover {
		background: transparent;
	}

	.rocker-btn[aria-pressed='true'] .r-count {
		background: rgb(0 0 0 / 0.18);
		color: var(--mpc-pad-text);
		opacity: 0.95;
	}
</style>
