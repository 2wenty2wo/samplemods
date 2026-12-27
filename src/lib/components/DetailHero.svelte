<script>
	import DownloadIcon from '#lib/DownloadIcon.svelte';
	import GithubLogo from '#lib/GithubLogo.svelte';
	import Globe from '#lib/Globe.svelte';
	import RedditLogo from '#lib/RedditLogo.svelte';
	import { withBase } from '#lib/site-paths.js';
	import { makerPath } from '#lib/makers.js';
	import StarIcon from '#lib/StarIcon.svelte';
	import CategoryChip from '#lib/components/CategoryChip.svelte';
	import ProjectSplash from '#lib/components/ProjectSplash.svelte';
	import HeartButton from '#lib/components/HeartButton.svelte';
	import InstallIcon from '#lib/InstallIcon.svelte';
	import { hearts } from '#lib/hearts.svelte.js';
	import {
		entryPath,
		sectionLabel,
		sectionSingular,
		websiteDuplicatesGithubRepo
	} from '#lib/categories.js';

	/** @type {{
	 *   mod: any,
	 *   install: string | null,
	 *   priceChip: string | null,
	 *   heroMedia: { kind: string, src: string | null },
	 *   pixelatedUrls: Record<string, boolean>,
	 *   latestRelease: any,
	 *   latestReleaseUrl: string | null,
	 *   siteHost: string | null,
	 *   releasesLength: number,
	 *   onScreenImageLoad: (e: Event, src: string | null) => void,
	 *   openLightbox: (src: string, alt: string) => void
	 * }} */
	let {
		mod,
		install,
		priceChip,
		heroMedia,
		pixelatedUrls,
		latestRelease,
		latestReleaseUrl,
		siteHost,
		releasesLength,
		onScreenImageLoad,
		openLightbox
	} = $props();
	const hostByline = $derived(
		Array.isArray(mod.host_names) && mod.host_names.length ? mod.host_names.join(' / ') : ''
	);
</script>

<section class="detail-hero-band">
	<div class="detail-hero-inner">
		<nav class="breadcrumbs" aria-label="Breadcrumb">
			<ol>
				<li>
					<a class="crumb-link" href={withBase('/')}>Catalog</a>
				</li>
				<li>
					<a class="crumb-link" href={withBase(`/?section=${sectionSingular(mod.section)}`)}>
						{sectionLabel(mod.section)}
					</a>
				</li>
				<li>
					<a class="crumb-current" href={withBase(entryPath(mod))} aria-current="page">{mod.name}</a>
				</li>
			</ol>
		</nav>

		<div class="detail-screen-panel">
			<!-- 4:3 Glossy Black Bezel Frame -->
			<div class="hero-screen-col">
				<button
					type="button"
					class={['bezel-screen hero-bezel', { 'is-clickable': !!heroMedia.src }]}
					disabled={!heroMedia.src}
					onclick={() => heroMedia.src && openLightbox(heroMedia.src, `${mod.name} preview`)}
					aria-label={heroMedia.src ? `Enlarge ${mod.name} preview` : undefined}
				>
					{#if heroMedia.src}
						<img
							class={['screen-img', {
								'is-logo': heroMedia.kind === 'logo',
								pixelated: heroMedia.kind === 'shot' && pixelatedUrls[heroMedia.src]
							}]}
							src={heroMedia.src}
							alt="{mod.name} screen capture"
							width="320"
							height="240"
							fetchpriority="high"
							decoding="async"
							onload={(e) => onScreenImageLoad(e, heroMedia.src)}
						/>
					{:else}
						<ProjectSplash project={mod} />
					{/if}
				</button>
			</div>

			<!-- Entry Info & Hardware Action Buttons -->
			<div class="hero-info-col">
				<div class="hero-badges">
					<CategoryChip section={mod.section} />
					{#if install}
						<span class="chip chip-install">
							<InstallIcon install={mod.install} />
							{install}
						</span>
					{/if}
					{#if priceChip}
						<span class="chip chip-price">{priceChip}</span>
					{/if}
					{#if mod.status}
						<span class="badge-status {mod.status}">{mod.status}</span>
					{/if}
					{#if mod.stars != null}
						{#if hearts.available}
							<span class="screen-badge stars is-secondary-star" title="GitHub stars">
								<GithubLogo />{mod.stars}<span class="visually-hidden">
									GitHub {mod.stars === 1 ? 'star' : 'stars'}</span
								>
							</span>
						{:else}
							<span class="screen-badge stars">
								<StarIcon />{mod.stars}<span class="visually-hidden">
									{mod.stars === 1 ? ' star' : ' stars'}</span
								>
							</span>
						{/if}
					{/if}
					{#if latestRelease?.tag}
						<span class="screen-badge date">{latestRelease.label ?? latestRelease.tag}</span>
					{/if}
				</div>

				{#if hearts.available}
					<div class="detail-title-row">
						<h1 class="detail-title">{mod.name}</h1>
						<HeartButton id={mod.id} name={mod.name} variant="detail" />
					</div>
				{:else}
					<h1 class="detail-title">{mod.name}</h1>
				{/if}
				<p class="detail-byline">
					by
					<a href={withBase(makerPath(mod.author))}>{mod.author}</a>
					{#if mod.repo && !mod.repo_unavailable && mod.status !== 'removed'}
						<span class="byline-sep">·</span>
						<a
							href="https://github.com/{mod.repo}"
							target="_blank"
							rel="noopener noreferrer"
						>
							{mod.repo}
						</a>
					{/if}
				</p>
				<p class="detail-lead">{mod.description}</p>
				{#if hostByline}
					<p class="detail-byline">{hostByline}</p>
				{/if}
				{#if mod.repo_unavailable || mod.status === 'removed'}
					<p class="detail-removed-note">
						{mod.repo ? 'This repository is unavailable.' : 'This project is unavailable.'} Details are from the last update.
					</p>
				{/if}
				{#if mod.note}
					<p class="detail-entry-note">{mod.note}</p>
				{/if}

				{#if mod.security_notice}
					<p class="security-notice" role="note">
						<strong>Security notice</strong>
						{mod.security_notice}
					</p>
				{/if}

				<div class="hero-actions">
					{#if mod.repo && !mod.repo_unavailable && mod.status !== 'removed'}
						<a
							class="hw-action-btn blue"
							href="https://github.com/{mod.repo}"
							target="_blank"
							rel="noopener noreferrer"
						>
							<GithubLogo />
							<span>GitHub</span>
						</a>
					{:else if mod.website && siteHost}
						<a
							class="hw-action-btn blue site-link"
							href={mod.website}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Globe />
							<span>Website</span>
						</a>
					{/if}

					{#if mod.website && mod.repo && !mod.repo_unavailable && mod.status !== 'removed' && !websiteDuplicatesGithubRepo(mod.website, mod.repo)}
						<a
							class="hw-action-btn grey"
							href={mod.website}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Globe />
							<span>Website</span>
						</a>
					{/if}

					{#if mod.reddit && mod.status !== 'removed'}
						<a
							class="hw-action-btn grey"
							href={mod.reddit}
							target="_blank"
							rel="noopener noreferrer"
						>
							<RedditLogo />
							<span>Reddit</span>
						</a>
					{/if}

					{#if mod.status !== 'removed' && mod.downloads?.length}
						{#each mod.downloads as download}
							<a
								class="hw-action-btn orange"
								href={download.url}
								target="_blank"
								rel="noopener noreferrer"
							>
								<DownloadIcon />
								<span>{download.label}</span>
							</a>
						{/each}
					{:else if (mod.repo || releasesLength) && latestReleaseUrl && mod.status !== 'removed'}
						<a
							class="hw-action-btn orange"
							href={latestReleaseUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							<DownloadIcon />
							{#if mod.repo}
								<span>Download latest release{latestRelease?.tag ? ` (${latestRelease.label ?? latestRelease.tag})` : ''}</span>
							{:else}
								<span>Download release</span>
							{/if}
						</a>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>

<style>
.detail-hero-band {
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		border-bottom: 4px solid var(--mpc-body-recess);
		padding: 1.15rem 0 1.65rem;
		margin-bottom: 1.75rem;
	}

.detail-hero-inner {
		width: min(1200px, 100% - 2rem);
		margin-inline: auto;
	}

.breadcrumbs {
		margin-bottom: 0.65rem;
		font-size: 0.74rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

.breadcrumbs ol {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

.breadcrumbs li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-block-size: var(--target-size, 24px);
	}

.breadcrumbs li + li::before {
		content: '›' / '';
		color: #6b7284;
	}

.crumb-link {
		color: var(--mpc-screen-cyan);
		text-decoration: none;
	}

.crumb-link:hover {
		color: var(--mpc-screen-yellow);
		text-decoration: underline;
	}

.crumb-current {
		color: var(--mpc-screen-yellow);
		text-decoration: none;
	}

.detail-screen-panel {
		background:
			linear-gradient(180deg, rgb(232 200 17 / 0.04) 0%, transparent 65%),
			var(--mpc-screen-bg);
		border: 2px solid #252934;
		border-left: 4px solid var(--pad-glow, var(--mpc-screen-yellow));
		border-radius: 8px;
		padding: 1.25rem;
		box-shadow:
			inset 0 2px 10px rgb(0 0 0 / 0.85),
			0 1px 0 rgb(255 255 255 / 0.07);
		display: grid;
		grid-template-columns: minmax(260px, 360px) 1fr;
		gap: 1.5rem;
		align-items: center;
	}

.hero-bezel {
		width: 100%;
		padding: 0;
		cursor: default;
	}

/* A <button> doesn't resolve height: 100% for its child, so pin the image to the 4:3 frame. */

.hero-bezel .screen-img {
		position: absolute;
		inset: 0;
	}

.hero-bezel.is-clickable {
		cursor: zoom-in;
	}

.hero-info-col {
		display: grid;
		gap: 0.65rem;
		min-width: 0;
	}

.hero-badges {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
	}

.hero-badges .screen-badge.stars.is-secondary-star {
		color: #a4acb9;
		background: rgb(8 9 12 / 0.65);
		border-color: #262a36;
		font-size: 0.64rem;
		font-weight: 600;
		padding: 0.12rem 0.38rem;
	}

.hero-badges .screen-badge.stars.is-secondary-star :global(svg) {
		width: 0.92em;
		height: 0.92em;
		margin-right: 0.24em;
		vertical-align: -0.1em;
	}

.detail-title-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
	}

.detail-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 600;
		font-variation-settings: 'wdth' 100, 'wght' 600;
		font-size: clamp(1.5rem, 3.2vw, 2.2rem);
		line-height: 1.12;
		color: var(--mpc-screen-white);
		letter-spacing: -0.01em;
		overflow-wrap: anywhere;
	}

.detail-byline {
		margin: -0.2rem 0 0;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: #9ba3b4;
	}

.detail-byline a {
		color: var(--mpc-screen-cyan);
		text-decoration: none;
	}

.detail-byline a:hover {
		text-decoration: underline;
	}

.byline-sep {
		margin-inline: 0.35rem;
		opacity: 0.6;
	}

.detail-lead {
		margin: 0;
		font-size: 1.02rem;
		line-height: 1.5;
		color: var(--mpc-screen-text);
		max-width: 68ch;
	}

.detail-removed-note,
.detail-entry-note {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: #9ba3b4;
	}

.security-notice {
		margin: 0;
		max-width: 68ch;
		padding: 0.7rem 0.9rem;
		border-left: 4px solid var(--mpc-btn-orange);
		border-radius: 4px;
		background: #1b1b1b;
		color: var(--mpc-screen-text);
		font-size: 0.94rem;
		line-height: 1.45;
		overflow-wrap: anywhere;
	}

.security-notice strong {
		display: block;
		color: var(--mpc-btn-orange);
	}

.hero-actions:empty {
		display: none;
	}

.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		padding-top: 0.25rem;
	}

.hero-actions .hw-action-btn > :global(svg) {
		width: 1.15em;
		height: 1.15em;
		margin-right: 0;
		vertical-align: 0;
	}

@media (max-width: 720px) {
.detail-hero-inner {
			width: calc(100% - 1.25rem);
		}

.detail-screen-panel {
			grid-template-columns: 1fr;
			padding: 0.95rem;
			gap: 1rem;
		}

.hero-actions {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
			gap: 0.5rem;
		}

.hero-actions .hw-action-btn.orange {
			grid-column: 1 / -1;
			order: -1;
			padding: 0.58rem 0.85rem;
			font-size: 0.78rem;
		}

.hero-actions:has(.site-link) {
			display: flex;
		}

.hero-actions:has(.site-link) .hw-action-btn {
			order: 0;
			min-height: 42px;
			padding: 0.5rem 0.6rem;
			font-size: 0.75rem;
			letter-spacing: 0.04em;
			text-align: center;
			overflow-wrap: anywhere;
		}
	}

@media (max-width: 359px) {
.hero-actions:has(.site-link) .hw-action-btn {
			padding-inline: 0.25rem;
			letter-spacing: 0;
			gap: 0.2rem;
		}
	}
</style>
