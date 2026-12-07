<script>
	/** @type {{
	 *   videos: Array<{ id: string, title: string }>,
	 *   openVideoLightbox: (video: { id: string, title: string }, trigger?: HTMLElement | null) => void
	 * }} */
	let { videos, openVideoLightbox } = $props();
</script>

{#if videos.length}
	<section class="detail-section video-section" aria-label="Videos">
		<div class="section-header">
			<h2 class="silk-heading">Videos ({videos.length})</h2>
		</div>

		<ul class="video-grid">
			{#each videos as video (video.id)}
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
							<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
						</span>
					</button>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<style>
.section-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}

.video-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 216px), 1fr));
		gap: 0.85rem;
	}

.video-item {
		display: grid;
		gap: 0.35rem;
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

@media (hover: hover) and (pointer: fine) {
	.video-thumb-btn:hover {
		border-color: var(--mpc-btn-orange);
		box-shadow: 0 0 12px color-mix(in srgb, var(--mpc-btn-orange) 65%, transparent);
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
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 50%;
		color: var(--mpc-screen-cyan);
		background: rgb(0 0 0 / 0.6);
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.25);
		pointer-events: none;
	}

@media (prefers-reduced-motion: reduce) {
	.video-thumb-btn {
		transition: border-color 140ms ease, box-shadow 140ms ease;
	}

	.video-thumb-btn:active {
		transform: none;
	}
}
</style>
