<script>
	import { tick } from 'svelte';
	import autoAnimate from '@formkit/auto-animate';
	import { partitionMediaTiles } from '$lib/media-gallery.js';

	/** @type {{
	 *   resetKey?: string,
	 *   videos: Array<{ id: string, title: string }>,
	 *   openVideoLightbox: (video: { id: string, title: string }, trigger?: HTMLElement | null) => void
	 * }} */
	let { resetKey = '', videos, openVideoLightbox } = $props();

	let expanded = $state(false);
	/** @type {HTMLUListElement | undefined} */
	let gridEl = $state();
	/** @type {HTMLButtonElement | undefined} */
	let expandBtn = $state();

	$effect(() => {
		resetKey;
		expanded = false;
	});

	const split = $derived(partitionMediaTiles(videos, expanded));
	const mediaCols = $derived(Math.min(split.visible.length + (split.collapsed ? 1 : 0), 3));

	async function expand() {
		const firstRevealed = split.visible.length;
		expanded = true;
		await tick();
		/** @type {HTMLButtonElement | undefined} */
		const target = gridEl?.querySelectorAll('button.video-thumb-btn')[firstRevealed];
		target?.focus();
	}

	async function collapse() {
		expanded = false;
		await tick();
		expandBtn?.focus();
	}
</script>

{#if videos.length}
	<section class="detail-section video-section" aria-label="Videos">
		<div class="section-header">
			<h2 class="silk-heading">Videos ({videos.length})</h2>
			{#if split.canCollapse && expanded}
				<button
					type="button"
					class="media-toggle-btn"
					aria-expanded="true"
					aria-controls="videos-grid"
					onclick={collapse}
				>
					Show less
				</button>
			{/if}
		</div>

		<ul
			id="videos-grid"
			bind:this={gridEl}
			class="video-grid"
			style="--media-cols: {mediaCols}"
			use:autoAnimate={{ duration: 200, easing: 'ease-out' }}
		>
			{#each split.visible as video (video.id)}
				<li class="video-item">
					<button
						type="button"
						class="bezel-screen video-frame video-thumb-btn"
						aria-label="Play video: {video.title}"
						onclick={(e) => openVideoLightbox(video, e.currentTarget)}
					>
						<img
							class="screen-img"
							src="https://i.ytimg.com/vi/{video.id}/hqdefault.jpg"
							alt=""
							loading="lazy"
							decoding="async"
							referrerpolicy="strict-origin-when-cross-origin"
						/>
						<span class="play-badge" aria-hidden="true">
							<svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
						</span>
					</button>
				</li>
			{/each}
			{#if split.collapsed}
				<li class="video-item">
					<button
						bind:this={expandBtn}
						type="button"
						class="bezel-screen video-frame video-thumb-btn mosaic-btn"
						aria-expanded="false"
						aria-controls="videos-grid"
						aria-label="Show {split.hidden.length} more videos"
						onclick={expand}
					>
						<span
							class="mosaic-grid"
							class:is-two={split.collage.length === 2}
							class:is-three={split.collage.length === 3}
							aria-hidden="true"
						>
							{#each split.collage as thumb (thumb.id)}
								<img
									class="mosaic-img"
									src="https://i.ytimg.com/vi/{thumb.id}/hqdefault.jpg"
									alt=""
									loading="lazy"
									decoding="async"
									referrerpolicy="strict-origin-when-cross-origin"
								/>
							{/each}
						</span>
						<span class="mosaic-scrim" aria-hidden="true">+{split.hidden.length}</span>
					</button>
				</li>
			{/if}
		</ul>
	</section>
{/if}

<style>
	.section-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem 0.75rem;
	}

	.media-toggle-btn {
		border: 1px solid rgb(27 28 32 / 0.24);
		border-radius: 4px;
		background: var(--mpc-body-mid);
		color: var(--mpc-silkscreen);
		font-family: var(--font-sans);
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.2rem 0.55rem;
		cursor: pointer;
		transition:
			background 140ms var(--ease-out),
			border-color 140ms var(--ease-out);
	}

	.media-toggle-btn:hover {
		background: var(--mpc-pad-card-hover);
		border-color: rgb(27 28 32 / 0.45);
	}

	.video-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(var(--media-cols, 3), minmax(0, 1fr));
		gap: 0.55rem;
	}

	.video-item {
		display: grid;
		align-content: start;
		min-width: 0;
	}

	.video-frame {
		aspect-ratio: 16 / 9;
		width: 100%;
		margin: 0;
	}

	.video-thumb-btn {
		padding: 0;
		cursor: pointer;
		transition:
			transform 150ms var(--ease-out),
			border-color 150ms var(--ease-out),
			box-shadow 150ms var(--ease-out);
	}

	/* YouTube's hqdefault is 4:3 with baked-in letterbox bars; cover on a 16:9 tile crops them evenly. */
	.video-thumb-btn .screen-img {
		position: absolute;
		inset: 0;
		object-fit: cover;
		object-position: center;
	}

	.mosaic-grid {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-template-rows: repeat(2, 1fr);
		gap: 2px;
		background: var(--mpc-bezel-black);
	}

	.mosaic-grid.is-two {
		grid-template-rows: 1fr;
	}

	.mosaic-grid.is-three .mosaic-img:first-child {
		grid-row: span 2;
	}

	.mosaic-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.mosaic-scrim {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		background: rgb(8 9 12 / 0.62);
		color: var(--mpc-screen-white);
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 800;
		letter-spacing: -0.01em;
		text-shadow: 0 1px 4px rgb(0 0 0 / 0.85);
		transition: background 150ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.video-thumb-btn:hover {
			border-color: var(--mpc-btn-orange);
			box-shadow: 0 0 12px color-mix(in srgb, var(--mpc-btn-orange) 65%, transparent);
		}

		.mosaic-btn:hover .mosaic-scrim {
			background: rgb(8 9 12 / 0.48);
		}
	}

	.video-thumb-btn:active {
		transform: scale(0.975);
	}

	.play-badge {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		display: grid;
		place-items: center;
		width: 1.95rem;
		height: 1.95rem;
		border-radius: 50%;
		color: var(--mpc-screen-cyan);
		background: rgb(0 0 0 / 0.62);
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.25);
		pointer-events: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.video-thumb-btn,
		.mosaic-scrim {
			transition: border-color 140ms ease, box-shadow 140ms ease;
		}

		.video-thumb-btn:active {
			transform: none;
		}
	}
</style>
