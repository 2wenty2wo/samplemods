<script>
import { withBase } from '#lib/site-paths.js';
	import { makerPath } from '#lib/makers.js';
	import StarIcon from '#lib/StarIcon.svelte';
	import GithubLogo from '#lib/GithubLogo.svelte';
	import CategoryChip from '#lib/components/CategoryChip.svelte';
	import ProjectSplash from '#lib/components/ProjectSplash.svelte';
	import HeartButton from '#lib/components/HeartButton.svelte';
	import InstallIcon from '#lib/InstallIcon.svelte';
	import { hearts } from '#lib/hearts.svelte.js';
	import {
		sectionGlow,
		entryPath,
		installLabel,
		priceBadge,
		updatedAt
	} from '#lib/categories.js';
	import { assetUrl } from '#lib/media.js';
	import { formatCatalogDate } from '#lib/format-date.js';

	/** @type {{
	 *   mod: any,
	 *   pixelatedUrls: Record<string, boolean>,
	 *   onScreenImageLoad: (e: Event, src: string | null) => void,
	 *   layout?: 'row' | 'stack'
	 * }} */
	// layout: phones show a row (screen left) unless 'stack'; desktop always stacks.
	let { mod, pixelatedUrls, onScreenImageLoad, layout = 'row' } = $props();

	/**
	 * Priority: first screenshot -> logo centred on black -> generated splash fallback.
	 * @param {{ logo?: string | null, screenshots?: string[] }} entry
	 */
	function cardScreenMedia(entry) {
		if (entry.screenshots?.length) {
			return { kind: 'shot', src: assetUrl(entry.screenshots[0]) };
		}
		if (entry.logo) {
			return { kind: 'logo', src: assetUrl(entry.logo) };
		}
		return { kind: 'splash', src: null };
	}

	/** @param {string | number | null | undefined} value */
	function formatUpdated(value) {
		return formatCatalogDate(value);
	}

	const media = $derived(cardScreenMedia(mod));
	const install = $derived(installLabel(mod.install));
	const hostByline = $derived(
		Array.isArray(mod.host_names) && mod.host_names.length ? mod.host_names.join(' / ') : ''
	);
	const fwClass = $derived(
		mod.firmware_status === '1.4'
			? 'fw-1-4'
			: mod.firmware_status === '1.3'
				? 'fw-1-3'
				: ''
	);
	const updatedLabel = $derived(formatUpdated(updatedAt(mod)));
</script>

<article
	class={['pad-card', { 'is-row': layout === 'row' }]}
	style="--pad-glow: {sectionGlow(mod.section)}"
	aria-labelledby="card-section-{mod.id} card-title-{mod.id}"
	aria-describedby={hostByline ? `card-plugin-${mod.id}` : undefined}
>
	<!-- 4:3 Glossy Black Bezel Screen Display -->
	<div class="bezel-screen card-screen">
		{#if media.src}
			<img
				class={['screen-img', {
					'is-logo': media.kind === 'logo',
					pixelated: media.kind === 'shot' && pixelatedUrls[media.src]
				}]}
				src={media.src}
				alt=""
				loading="lazy"
				onload={(e) => onScreenImageLoad(e, media.src)}
			/>
			{#if mod.firmware_status && mod.firmware_label}
				<span class="fw-chip fw-chip-corner {fwClass}">
					{mod.firmware_label}
				</span>
			{/if}
		{:else}
			<ProjectSplash project={mod}>
				{#if mod.firmware_status && mod.firmware_label}
					<span class="fw-chip {fwClass}">{mod.firmware_label}</span>
				{/if}
			</ProjectSplash>
		{/if}
	</div>

	<div class="card-badges">
		<CategoryChip id="card-section-{mod.id}" section={mod.section} />
		{#if mod.firmware_status && mod.firmware_label}
			<!-- Phone row: firmware moves off the small thumbnail (desktop keeps it on the screen). -->
			<span class="fw-chip fw-chip-row {fwClass}">{mod.firmware_label}</span>
		{/if}
		{#if install}
			<span class="chip chip-install">
				<InstallIcon install={mod.install} />
				{install}
			</span>
		{/if}
		{#if priceBadge(mod.price)}
			<span class="chip chip-price">{priceBadge(mod.price)}</span>
		{/if}
		{#if mod.status && mod.status !== 'experimental'}
			<span class="badge-status {mod.status}">{mod.status}</span>
		{/if}
	</div>

	<div class="card-body">
		<h2 id="card-title-{mod.id}" class="card-title"><a class="card-primary" href={withBase(entryPath(mod))}>{mod.name}</a></h2>
		{#if mod.security_notice}
			<strong class="security-flag">Security notice</strong>
		{/if}
		<p class="card-desc">{mod.description}</p>
		{#if hostByline}
			<p id="card-plugin-{mod.id}" class="card-desc plugin-support">{hostByline}</p>
		{/if}
	</div>

	{#if hearts.available}
		<div class="card-footer has-heart">
			<div class="card-meta-col">
				<a class="card-author" href={withBase(makerPath(mod.author))}>{mod.author}</a>
				{#if mod.stars != null || updatedLabel}
					<div class="card-meta-sub">
						{#if mod.stars != null}
							<span class="gh-star-secondary" title="GitHub stars">
								<GithubLogo />{mod.stars}<span class="visually-hidden">
									GitHub {mod.stars === 1 ? 'star' : 'stars'}</span
								>
							</span>
						{/if}
						{#if mod.stars != null && updatedLabel}
							<span class="meta-sep" aria-hidden="true">·</span>
						{/if}
						{#if updatedLabel}
							<span class="meta-date-secondary" title="Last updated">{updatedLabel}</span>
						{/if}
					</div>
				{/if}
			</div>
			<HeartButton id={mod.id} name={mod.name} variant="card" />
		</div>
	{:else}
		<div class="card-footer">
			<a class="card-author" href={withBase(makerPath(mod.author))}>{mod.author}</a>
			<div class="card-readout">
				{#if mod.stars != null}
					<span class="screen-badge stars">
						<StarIcon />{mod.stars}<span class="visually-hidden">
							{mod.stars === 1 ? ' star' : ' stars'}</span
						>
					</span>
				{/if}
				{#if updatedLabel}
					<span class="screen-badge date" title="Last updated">{updatedLabel}</span>
				{/if}
			</div>
		</div>
	{/if}
</article>

<style>
.pad-card { position: relative; }
.card-primary { color: inherit; text-decoration: none; }
.card-primary::after { content: ""; position: absolute; inset: 0; border-radius: var(--radius); }
.card-primary:focus-visible { outline: none; }
.card-primary:focus-visible::after { outline: 3px solid var(--mpc-focus-ring); outline-offset: 3px; }
.card-author { position: relative; z-index: 1; }
.card-screen {
		width: 100%;
	}

.card-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

.card-body {
		display: grid;
		gap: 0.35rem;
		margin-bottom: auto;
	}

.card-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 110%;
		font-variation-settings: 'wdth' 110, 'wght' 800;
		font-size: 1.08rem;
		line-height: 1.22;
		color: var(--mpc-pad-text);
		overflow-wrap: anywhere;
	}

.security-flag {
		justify-self: start;
		background: var(--mpc-btn-orange);
		color: #000;
		padding: 0.12rem 0.4rem;
		border-radius: 3px;
		font-size: 0.78rem;
	}

.card-desc {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.45;
		color: var(--mpc-pad-desc);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

.plugin-support {
		font-size: 0.78rem;
		font-weight: 700;
	}

.card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--mpc-pad-card-divider);
	}

.card-footer.has-heart {
		padding-top: 0.55rem;
	}

.card-meta-col {
		display: flex;
		flex-direction: column;
		gap: 0.14rem;
		min-width: 0;
		flex: 1 1 auto;
	}

.card-meta-sub {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		min-width: 0;
		font-family: var(--font-mono);
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--mpc-silkscreen-muted);
		font-variant-numeric: tabular-nums;
	}

.gh-star-secondary {
		display: inline-flex;
		align-items: center;
		color: var(--mpc-pad-author);
		opacity: 0.88;
		white-space: nowrap;
	}

.gh-star-secondary :global(svg) {
		width: 0.92em;
		height: 0.92em;
		margin-right: 0.2em;
		vertical-align: -0.1em;
	}

.meta-sep {
		opacity: 0.45;
	}

.meta-date-secondary {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		opacity: 0.82;
	}

.card-author {
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		color: var(--mpc-pad-author);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

.card-readout {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		flex-shrink: 0;
	}

.fw-chip-row {
		display: none;
	}

/* Phones: a compact row, the MPC screen on the left and the text on the right. */
@media (max-width: 640px) {
	.pad-card.is-row {
		display: grid;
		grid-template-columns: 6.75rem minmax(0, 1fr);
		grid-template-areas:
			'screen badges'
			'screen body'
			'screen footer';
		grid-template-rows: auto 1fr auto;
		column-gap: 0.75rem;
		row-gap: 0.3rem;
		padding: 0.6rem;
		align-items: start;
	}

	.is-row .card-screen {
		grid-area: screen;
		align-self: center;
		border-width: 3px;
	}

	.is-row .card-screen :global(.fw-chip-corner) {
		display: none;
	}

	/* On the light pad the chip is a recessed LED window, not a floating label over a screenshot. */
	.is-row .fw-chip-row {
		display: inline-flex;
		align-self: center;
		backdrop-filter: none;
		box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.6);
	}

	.is-row .card-badges {
		grid-area: badges;
	}

	/* Install and status stay on the project page; the row keeps section, firmware and price. */
	.is-row .card-badges :global(.chip-install),
	.is-row .card-badges :global(.badge-status) {
		display: none;
	}

	.is-row .card-body {
		grid-area: body;
		gap: 0.15rem;
		margin-bottom: 0;
	}

	.is-row .card-title {
		font-size: 1rem;
		line-height: 1.2;
	}

	/* One line with an ellipsis; the full text is on the project page. */
	.is-row .card-desc {
		display: block;
		font-size: 0.8rem;
		line-height: 1.35;
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.is-row .plugin-support {
		display: none;
	}

	.is-row .card-footer {
		grid-area: footer;
		padding-top: 0.35rem;
	}

	.is-row .card-footer.has-heart {
		padding-top: 0.32rem;
		gap: 0.4rem;
	}

	.is-row .card-meta-col {
		gap: 0.08rem;
	}

	/* A 40px-tall tap area for the maker link without making the row taller. */
	.is-row .card-author {
		padding-block: 0.7rem;
		margin-block: -0.7rem;
	}

	.is-row .card-meta-col .card-author {
		padding-block: 0.15rem;
		margin-block: 0;
	}

	.is-row .card-screen :global(.splash-topbar),
	.is-row .card-screen :global(.splash-footer) {
		display: none;
	}

	.is-row .card-screen :global(.splash-fallback) {
		padding: 0.3rem;
		justify-content: center;
	}

	.is-row .card-screen :global(.splash-title) {
		font-size: 0.72rem;
	}
}

/* Tiny screens: a smaller screenshot leaves the name room for two lines. */
@media (max-width: 300px) {
	.pad-card.is-row {
		grid-template-columns: 5rem minmax(0, 1fr);
		column-gap: 0.55rem;
	}
}

/* Narrowest phones: the date gives way so the maker's name stays readable. */
@media (max-width: 360px) {
	.is-row .card-readout :global(.date),
	.is-row .meta-date-secondary,
	.is-row .meta-sep {
		display: none;
	}
}
</style>
