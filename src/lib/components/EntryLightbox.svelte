<script>
/** @type {{
	 *   lightbox: HTMLDialogElement | undefined,
	 *   lightboxSrc: string | null,
	 *   lightboxAlt: string,
	 *   lightboxVideo?: { id: string, title: string } | null,
	 *   pixelatedUrls: Record<string, boolean>,
	 *   closeLightbox: () => void,
	 *   onLightboxClose?: () => void
	 * }} */
	let {
		lightbox = $bindable(),
		lightboxSrc = $bindable(null),
		lightboxAlt,
		lightboxVideo = $bindable(null),
		pixelatedUrls,
		closeLightbox,
		onLightboxClose
	} = $props();

	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let clearTimer;

	function clearIfClosed() {
		clearTimeout(clearTimer);
		if (!lightbox?.open) {
			lightboxSrc = null;
			lightboxVideo = null;
		}
	}
</script>

<dialog
	bind:this={lightbox}
	class="lightbox"
	aria-label={lightboxVideo ? lightboxVideo.title : lightboxAlt || 'Screenshot preview'}
	closedby="any"
	onclick={(e) => {
		/* Fallback light-dismiss for browsers without closedby support */
		if (e.target === lightbox) closeLightbox();
	}}
	onclose={() => {
		/* Remove video iframe immediately on close so playback and audio stop right away. */
		lightboxVideo = null;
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
	{#if lightboxVideo}
		<div class="bezel-screen lightbox-screen lightbox-video">
			<iframe
				src="https://www.youtube-nocookie.com/embed/{lightboxVideo.id}?autoplay=1&rel=0"
				title={lightboxVideo.title}
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				allowfullscreen
				referrerpolicy="strict-origin-when-cross-origin"
			></iframe>
		</div>
	{:else if lightboxSrc}
		<div class="bezel-screen lightbox-screen">
			<img
				class="screen-img"
				class:pixelated={pixelatedUrls[lightboxSrc]}
				src={lightboxSrc}
				alt={lightboxAlt}
				fetchpriority="low"
				decoding="async"
			/>
		</div>
	{/if}
	<form method="dialog" class="lightbox-actions">
		<button type="submit" class="hw-action-btn orange">Close</button>
	</form>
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
		justify-content: flex-end;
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
