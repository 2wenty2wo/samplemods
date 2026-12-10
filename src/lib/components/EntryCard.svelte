<script>
import { base } from '$app/paths';
	import { makerPath } from '$lib/makers.js';
	import StarIcon from '$lib/StarIcon.svelte';
	import CategoryChip from '$lib/components/CategoryChip.svelte';
	import InstallIcon from '$lib/InstallIcon.svelte';
	import {
		sectionGlow,
		sectionSingularLabel,
		entryPath,
		installLabel,
		priceBadge
	} from '$lib/categories.js';
	import { assetUrl } from '$lib/media.js';
	import { formatCatalogDate } from '$lib/format-date.js';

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
</script>

<article
	class="pad-card"
	class:is-row={layout === 'row'}
	style="--pad-glow: {sectionGlow(mod.section)}"
	aria-labelledby="card-section-{mod.id} card-title-{mod.id}"
	aria-describedby={hostByline ? `card-plugin-${mod.id}` : undefined}
>
	<!-- 4:3 Glossy Black Bezel Screen Display -->
	<div class="bezel-screen card-screen">
		{#if media.src}
			<img
				class="screen-img"
				class:is-logo={media.kind === 'logo'}
				class:pixelated={media.kind === 'shot' && pixelatedUrls[media.src]}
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
			<div class="splash-fallback">
				<div class="splash-topbar">
					<span class="splash-cat" aria-hidden="true">{sectionSingularLabel(mod.section)}</span>
					{#if mod.firmware_status && mod.firmware_label}
						<span class="fw-chip {fwClass}">
							{mod.firmware_label}
						</span>
					{/if}
				</div>
				<p class="splash-title" aria-hidden="true">{mod.name}</p>
				<div class="splash-footer" aria-hidden="true">
					<span class="splash-bar"></span>
					<span class="splash-author">{mod.author}</span>
				</div>
			</div>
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
		<h2 id="card-title-{mod.id}" class="card-title"><a class="card-primary" href="{base}{entryPath(mod)}">{mod.name}</a></h2>
		<p class="card-desc">{mod.description}</p>
		{#if hostByline}
			<p id="card-plugin-{mod.id}" class="card-desc plugin-support">{hostByline}</p>
		{/if}
	</div>

	<div class="card-footer">
		<a class="card-author" href="{base}{makerPath(mod.author)}">{mod.author}</a>
		<div class="card-readout">
			{#if mod.stars != null}
				<span class="screen-badge stars">
					<StarIcon />{mod.stars}<span class="visually-hidden">
						{mod.stars === 1 ? ' star' : ' stars'}</span
					>
				</span>
			{/if}
			{#if formatUpdated(mod.pushed_at)}
				<span class="screen-badge date">{formatUpdated(mod.pushed_at)}</span>
			{/if}
		</div>
	</div>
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

.card-desc {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.45;
		color: #2c2e36;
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
		border-top: 1px solid rgb(0 0 0 / 0.12);
	}

.card-author {
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		color: #2f323b;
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

	/* A 40px-tall tap area for the maker link without making the row taller. */
	.is-row .card-author {
		padding-block: 0.7rem;
		margin-block: -0.7rem;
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
	.is-row .card-readout :global(.date) {
		display: none;
	}
}
</style>
