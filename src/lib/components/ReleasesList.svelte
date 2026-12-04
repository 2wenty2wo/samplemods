<script>
	import CaretIcon from '$lib/CaretIcon.svelte';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
import { hostnameOf } from '$lib/categories.js';
	import EntryProse from '$lib/components/EntryProse.svelte';
	import ReleaseHistory from '$lib/components/ReleaseHistory.svelte';

	/** @type {{
	 *   mod: any,
	 *   releases: any[],
	 *   formatUpdated: (value: string | number | null | undefined) => string | null
	 * }} */
	let { mod, releases, formatUpdated } = $props();
</script>

{#if releases.length || mod.release_history?.length}
	<section id="releases" class="detail-section" aria-label="Recent releases">
		<h2 class="silk-heading">Recent releases</h2>
		<ul class="release-list">
			{#each releases as rel, i (rel.tag)}
				<li class="release-card mpc-panel">
					<div class="release-header">
						<div class="release-title-group">
							{#if rel.html_url && mod.status !== 'removed'}
								<a
									class="screen-badge date release-tag-link"
									href={rel.html_url}
									target="_blank"
									rel="noopener noreferrer"
								>
									{rel.label ?? rel.tag}
								</a>
							{:else}
								<span class="screen-badge date">{rel.label ?? rel.tag}</span>
							{/if}
							{#if rel.name && rel.name !== (rel.label ?? rel.tag)}
								<span class="release-title">{rel.name}</span>
							{/if}
							{#if formatUpdated(rel.published_at)}
								<span class="release-pub-date">{formatUpdated(rel.published_at)}</span>
							{/if}
						</div>
						{#if rel.html_url && mod.status !== 'removed'}
							<a
								class="release-ext-link"
								href={rel.html_url}
								target="_blank"
								rel="noopener noreferrer"
							>
								{#if mod.repo}
									Release on GitHub&nbsp;<ExternalIcon />
								{:else}
									Download{hostnameOf(rel.html_url) ? ` on ${hostnameOf(rel.html_url)}` : ''}&nbsp;<ExternalIcon />
								{/if}
							</a>
						{/if}
					</div>

					{#if rel.body_html?.trim()}
						<details class="release-details" open={i === 0}>
							<summary class="release-summary">
								<span class="release-summary-label">
									<CaretIcon />
									<span>Release notes</span>
								</span>
								{#if rel.truncated}
									<span class="trunc-badge">Truncated</span>
								{/if}
							</summary>
							<div class="release-notes-box">
								<EntryProse html={rel.body_html} className="release-prose" />
							</div>
							{#if rel.truncated && mod.status !== 'removed' && rel.html_url}
								<p class="release-truncated-note">
									Truncated,
									<a href={rel.html_url} target="_blank" rel="noopener noreferrer">
										see full notes on GitHub&nbsp;<ExternalIcon />
									</a>
								</p>
							{/if}
						</details>
					{/if}
				</li>
			{/each}
		</ul>
		{#if (mod.release_history?.length ?? 0) > releases.length}
			<ReleaseHistory {mod} history={mod.release_history} />
		{/if}
	</section>
{/if}

<style>
/* —— Recent Releases Section —— */

.release-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1rem;
		max-width: 72ch;
	}

.release-card {
		border-left: 4px solid var(--pad-glow, var(--mpc-btn-orange));
		padding: 0.95rem 1.15rem;
		display: grid;
		gap: 0.7rem;
	}

.release-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}

.release-title-group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

.release-tag-link {
		text-decoration: none;
	}

.release-title {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.98rem;
		color: var(--mpc-pad-text);
	}

.release-pub-date {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--mpc-silkscreen-muted);
	}

.release-ext-link {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--mpc-accent-red);
	}

.release-details {
		background: var(--mpc-body-light);
		border: none;
		border-top: 1px solid rgb(27 28 32 / 0.16);
		border-radius: 4px;
		overflow: hidden;
		interpolate-size: allow-keywords;
	}

.release-details::details-content {
		block-size: 0;
		overflow: clip;
		opacity: 0;
		transition:
			block-size 200ms var(--ease-out),
			opacity 180ms var(--ease-out),
			content-visibility 200ms allow-discrete;
	}

.release-details[open]::details-content {
		block-size: auto;
		opacity: 1;
	}

.release-summary {
		list-style: none;
		padding: 0.48rem 0.8rem;
		background: color-mix(in srgb, var(--mpc-body-mid) 45%, var(--mpc-body-light));
		font-family: var(--font-sans);
		font-size: 0.76rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--mpc-silkscreen);
		cursor: pointer;
		user-select: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		transition: background 120ms ease, color 120ms ease;
	}

.release-summary::-webkit-details-marker {
		display: none;
	}

@media (hover: hover) and (pointer: fine) {
	.release-summary:hover {
		background: #dedad3;
		color: var(--mpc-pad-text);
	}
}

.release-summary-label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

.release-summary-label :global(.caret-icon) {
		width: 0.85rem;
		height: 0.85rem;
		color: var(--mpc-accent-red);
		flex-shrink: 0;
		transition: transform 180ms var(--ease-out);
	}

.release-details[open] .release-summary-label :global(.caret-icon) {
		transform: rotate(90deg);
	}

.release-details[open] .release-summary {
		border-bottom: 1px solid rgb(27 28 32 / 0.12);
	}

@media (prefers-reduced-motion: reduce) {
	.release-details::details-content {
		transition:
			opacity 150ms ease,
			content-visibility 0ms allow-discrete;
	}

	.release-summary-label :global(.caret-icon) {
		transition: none;
	}
}

.trunc-badge {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding: 0.1rem 0.38rem;
		border-radius: 3px;
		background: var(--mpc-screen-bg);
		color: var(--mpc-screen-yellow);
	}

.release-notes-box {
		padding: 0.95rem 1.05rem;
		max-height: 320px;
		overflow-y: auto;
		line-height: 1.6;
	}

.release-truncated-note {
		margin: 0;
		padding: 0.55rem 1rem;
		background: color-mix(in srgb, var(--mpc-body-mid) 40%, var(--mpc-body-light));
		border-top: 1px solid rgb(27 28 32 / 0.12);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 600;
		color: var(--mpc-silkscreen);
	}

@media (max-width: 960px) {
	.release-list {
		max-width: 100%;
	}
}
</style>
