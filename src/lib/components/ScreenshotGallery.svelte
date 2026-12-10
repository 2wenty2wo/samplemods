<script>
	import { tick } from 'svelte';
	import autoAnimate from '@formkit/auto-animate';
	import { partitionMediaTiles } from '$lib/media-gallery.js';

	/** @type {{
	 *   mod: any,
	 *   galleryShots: string[],
	 *   pixelatedUrls: Record<string, boolean>,
	 *   onScreenImageLoad: (e: Event, src: string | null) => void,
	 *   openLightbox: (src: string, alt: string, trigger?: HTMLElement | null) => void
	 * }} */
	let { mod, galleryShots, pixelatedUrls, onScreenImageLoad, openLightbox } = $props();

	let expanded = $state(false);
	/** @type {HTMLUListElement | undefined} */
	let gridEl = $state();
	/** @type {HTMLButtonElement | undefined} */
	let expandBtn = $state();

	$effect(() => {
		mod.id;
		expanded = false;
	});

	const split = $derived(partitionMediaTiles(galleryShots, expanded));
	const mediaCols = $derived(Math.min(split.visible.length + (split.collapsed ? 1 : 0), 3));

	async function expand() {
		const firstRevealed = split.visible.length;
		expanded = true;
		await tick();
		/** @type {HTMLButtonElement | undefined} */
		const target = gridEl?.querySelectorAll('button.shot-thumb-btn')[firstRevealed];
		target?.focus();
	}

	async function collapse() {
		expanded = false;
		await tick();
		expandBtn?.focus();
	}
</script>

{#if galleryShots.length}
	<section class="detail-section media-section" aria-label="Screenshots">
		<div class="section-header">
			<h2 class="silk-heading">Screenshots ({galleryShots.length})</h2>
			{#if split.canCollapse && expanded}
				<button
					type="button"
					class="media-toggle-btn"
					aria-expanded="true"
					aria-controls="screenshots-grid"
					onclick={collapse}
				>
					Show less
				</button>
			{/if}
		</div>

		<ul
			id="screenshots-grid"
			bind:this={gridEl}
			class="shot-grid"
			style="--media-cols: {mediaCols}"
			use:autoAnimate={{ duration: 200, easing: 'ease-out' }}
		>
			{#each split.visible as src, i (src)}
				<li>
					<button
						type="button"
						class="bezel-screen shot-thumb-btn"
						onclick={(e) => openLightbox(src, `${mod.name} screenshot ${i + 1}`, e.currentTarget)}
					>
						<img
							class="screen-img"
							class:pixelated={pixelatedUrls[src]}
							{src}
							alt="{mod.name} screenshot {i + 1}"
							onload={(e) => onScreenImageLoad(e, src)}
						/>
					</button>
				</li>
			{/each}
			{#if split.collapsed}
				<li>
					<button
						bind:this={expandBtn}
						type="button"
						class="bezel-screen shot-thumb-btn mosaic-btn"
						aria-expanded="false"
						aria-controls="screenshots-grid"
						aria-label="Show {split.hidden.length} more screenshots"
						onclick={expand}
					>
						<span
							class="mosaic-grid"
							class:is-two={split.collage.length === 2}
							class:is-three={split.collage.length === 3}
							aria-hidden="true"
						>
							{#each split.collage as thumb (thumb)}
								<img
									class="mosaic-img"
									class:pixelated={pixelatedUrls[thumb]}
									src={thumb}
									alt=""
									loading="lazy"
									decoding="async"
									onload={(e) => onScreenImageLoad(e, thumb)}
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

	.shot-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(var(--media-cols, 3), minmax(0, 1fr));
		gap: 0.55rem;
	}

	.shot-thumb-btn {
		width: 100%;
		padding: 0;
		cursor: zoom-in;
		transition:
			transform 150ms var(--ease-out),
			border-color 150ms var(--ease-out),
			box-shadow 150ms var(--ease-out);
	}

	.mosaic-btn {
		cursor: pointer;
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
		font-size: 1.3rem;
		font-weight: 800;
		letter-spacing: -0.01em;
		text-shadow: 0 1px 4px rgb(0 0 0 / 0.85);
		transition: background 150ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.shot-thumb-btn:hover {
			border-color: var(--pad-glow, var(--mpc-btn-orange));
			box-shadow: 0 0 12px color-mix(in srgb, var(--pad-glow, var(--mpc-btn-orange)) 65%, transparent);
		}

		.mosaic-btn:hover .mosaic-scrim {
			background: rgb(8 9 12 / 0.48);
		}
	}

	.shot-thumb-btn:active {
		transform: scale(0.975);
	}

	@media (prefers-reduced-motion: reduce) {
		.shot-thumb-btn,
		.mosaic-scrim {
			transition: border-color 140ms ease, box-shadow 140ms ease;
		}

		.shot-thumb-btn:active {
			transform: none;
		}
	}
</style>
