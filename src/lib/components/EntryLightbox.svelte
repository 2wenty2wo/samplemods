<script>
	/** @typedef {{ kind: 'image', src: string, alt: string } | { kind: 'video', id: string, title: string }} LightboxItem */

	/** @type {{
	 *   lightbox: HTMLDialogElement | undefined,
	 *   items: LightboxItem[],
	 *   index: number,
	 *   pixelatedUrls: Record<string, boolean>,
	 *   closeLightbox: () => void,
	 *   onLightboxClose?: () => void
	 * }} */
	let {
		lightbox = $bindable(),
		items = $bindable([]),
		index = $bindable(0),
		pixelatedUrls,
		closeLightbox,
		onLightboxClose
	} = $props();

	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let clearTimer;

	const current = $derived(items[index] ?? null);
	const canStep = $derived(items.length > 1);

	function clearIfClosed() {
		clearTimeout(clearTimer);
		if (!lightbox?.open) {
			items = [];
			index = 0;
		}
	}

	/** @param {number} delta */
	function step(delta) {
		if (items.length <= 1) return;
		index = (index + delta + items.length) % items.length;
	}

	/** @param {KeyboardEvent} e */
	function onKeydown(e) {
		if (!canStep) return;
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			step(-1);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			step(1);
		}
	}
</script>

<dialog
	bind:this={lightbox}
	class="lightbox"
	aria-label={current
		? current.kind === 'video'
			? current.title
			: current.alt || 'Screenshot preview'
		: 'Media preview'}
	closedby="any"
	onkeydown={onKeydown}
	onclick={(e) => {
		/* Fallback light-dismiss for browsers without closedby support */
		if (e.target === lightbox) closeLightbox();
	}}
	onclose={() => {
		/* Remove video iframe immediately on close so playback and audio stop right away. */
		if (current?.kind === 'video') {
			items = [];
			index = 0;
		}
		onLightboxClose?.();
		clearTimeout(clearTimer);
		clearTimer = setTimeout(clearIfClosed, 220);
	}}
	ontransitionend={(e) => {
		if (e.target === lightbox && e.propertyName === 'opacity') {
			clearIfClosed();
		}
	}}
>
	{#if current?.kind === 'video'}
		{#key current.id}
			<div class="bezel-screen lightbox-screen lightbox-video">
				<iframe
					src="https://www.youtube-nocookie.com/embed/{current.id}?autoplay=1&rel=0"
					title={current.title}
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowfullscreen
					referrerpolicy="strict-origin-when-cross-origin"
				></iframe>
			</div>
		{/key}
	{:else if current?.kind === 'image'}
		<div class="bezel-screen lightbox-screen">
			<img
				class="screen-img"
				class:pixelated={pixelatedUrls[current.src]}
				src={current.src}
				alt={current.alt}
				fetchpriority="low"
				decoding="async"
			/>
		</div>
	{/if}
	<div class="lightbox-actions">
		{#if canStep}
			<div class="lightbox-nav">
				<button
					type="button"
					class="hw-action-btn grey"
					aria-label="Previous item"
					onclick={() => step(-1)}
				>
					← Prev
				</button>
				<span class="lightbox-count" aria-live="polite">{index + 1} / {items.length}</span>
				<button
					type="button"
					class="hw-action-btn grey"
					aria-label="Next item"
					onclick={() => step(1)}
				>
					Next →
				</button>
			</div>
		{/if}
		<form method="dialog" class="lightbox-close-form">
			<button type="submit" class="hw-action-btn orange">Close</button>
		</form>
	</div>
</dialog>

<style>
	.lightbox {
		border: 2px solid #262930;
		border-radius: 8px;
		padding: 1rem;
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		width: min(860px, 94vw);
		overscroll-behavior: contain;
		transform-origin: center;
		opacity: 0;
		transform: scale(0.96);
		transition:
			opacity 180ms var(--ease-out),
			transform 180ms var(--ease-out),
			overlay 180ms allow-discrete,
			display 180ms allow-discrete;
	}

	.lightbox[open] {
		opacity: 1;
		transform: scale(1);
		transition:
			opacity 250ms var(--ease-out),
			transform 250ms var(--ease-out),
			overlay 250ms allow-discrete,
			display 250ms allow-discrete;
	}

	@starting-style {
		.lightbox[open] {
			opacity: 0;
			transform: scale(0.96);
		}
	}

	.lightbox:modal {
		overscroll-behavior: contain;
	}

	.lightbox::backdrop {
		background: rgb(0 0 0 / 0.76);
		overflow: hidden;
		overscroll-behavior: contain;
		opacity: 0;
		transition:
			opacity 180ms var(--ease-out),
			overlay 180ms allow-discrete,
			display 180ms allow-discrete;
	}

	.lightbox[open]::backdrop {
		opacity: 1;
		transition:
			opacity 250ms var(--ease-out),
			overlay 250ms allow-discrete,
			display 250ms allow-discrete;
	}

	@starting-style {
		.lightbox[open]::backdrop {
			opacity: 0;
		}
	}

	.lightbox-screen {
		margin-bottom: 0.85rem;
	}

	.lightbox-video {
		aspect-ratio: 16 / 9;
		width: 100%;
	}

	.lightbox-video iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
	}

	.lightbox-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.lightbox-nav {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.lightbox-count {
		font-family: var(--font-screen);
		font-size: 0.78rem;
		color: var(--mpc-screen-grey);
		font-variant-numeric: tabular-nums;
		min-width: 3.2rem;
		text-align: center;
	}

	.lightbox-close-form {
		margin-left: auto;
	}

	@media (prefers-reduced-motion: reduce) {
		.lightbox,
		.lightbox[open] {
			transform: none;
		}

		@starting-style {
			.lightbox[open] {
				opacity: 0;
				transform: none;
			}
		}
	}
</style>
