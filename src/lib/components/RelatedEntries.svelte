<script>
import { base } from '$app/paths';
	import CheckIcon from '$lib/CheckIcon.svelte';
	import {
		sectionGlow,
		sectionSingularLabel,
		entryPath,
		initials
	} from '$lib/categories.js';
	import { assetUrl } from '$lib/media.js';

	/** @typedef {{ checked_by: string, versions: string, notes: string, status?: string, versions_1_4?: string }} CompatRow */

	/** @type {{
	 *   mod: any,
	 *   byId: Record<string, any>,
	 *   compatibleIds: string[],
	 *   launcherIds: string[],
	 *   compatRows?: Record<string, CompatRow>
	 * }} */
	let { mod, byId, compatibleIds, launcherIds, compatRows } = $props();

	/** @param {{ logo?: string | null, screenshots?: string[] }} entry */
	function miniCardMedia(entry) {
		if (entry.screenshots?.length) {
			return { kind: 'shot', src: assetUrl(entry.screenshots[0]) };
		}
		if (entry.logo) {
			return { kind: 'logo', src: assetUrl(entry.logo) };
		}
		return { kind: 'splash', src: null };
	}
</script>

{#snippet relatedMiniCards(ids)}
	<ul class="mini-card-list">
		{#each ids as id}
			{@const rel = byId[id]}
			<li>
				{#if rel}
					{@const media = miniCardMedia(rel)}
					<a
						class="pad-card mini-pad-card"
						href="{base}{entryPath(rel)}"
						style="--pad-glow: {sectionGlow(rel.section)}"
					>
						<div class="bezel-screen mini-bezel">
							{#if media.src}
								<img
									class="screen-img"
									class:is-logo={media.kind === 'logo'}
									src={media.src}
									alt=""
									loading="lazy"
								/>
							{:else}
								<span class="mini-initials">{initials(rel.name)}</span>
							{/if}
						</div>
						<div class="mini-card-info">
							<div class="mini-card-tags">
								<span class="chip chip-category">{sectionSingularLabel(rel.section)}</span>
								{#if rel.status}
									<span class="badge-status {rel.status}">{rel.status}</span>
								{/if}
							</div>
							<p class="mini-card-title">{rel.name}</p>
						</div>
					</a>
				{:else}
					<div class="pad-card mini-pad-card">
						<code>{id}</code>
					</div>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

{#snippet compatibilityCards(ids, rows)}
	<ul class="mini-card-list compat-card-list">
		{#each ids as id}
			{@const rel = byId[id]}
			{@const row = rows?.[id]}
			<li>
				{#if rel}
					{@const media = miniCardMedia(rel)}
					<a
						class="pad-card mini-pad-card compat-pad-card"
						href="{base}{entryPath(rel)}"
						style="--pad-glow: {sectionGlow(rel.section)}"
					>
						<div class="bezel-screen mini-bezel compat-bezel">
							{#if media.src}
								<img
									class="screen-img"
									class:is-logo={media.kind === 'logo'}
									src={media.src}
									alt=""
									loading="lazy"
								/>
							{:else}
								<span class="mini-initials compat-initials">{initials(rel.name)}</span>
							{/if}
						</div>
						<div class="compat-info">
							<div class="compat-title-group">
								<p class="mini-card-title compat-title">{rel.name}</p>
								<span class="chip chip-category compat-chip">{sectionSingularLabel(rel.section)}</span>
								{#if rel.status}
									<span class="badge-status {rel.status} compat-chip">{rel.status}</span>
								{/if}
							</div>
							{#if row?.versions}
								<p class="compat-version">
									{#if row.checked_by.startsWith('Tested') && !['Not yet', '–'].includes(row.status ?? '')}<CheckIcon />{/if}
									{#if row.versions_1_4}
										<span class="compat-pair"><span class="compat-fw">FW 1.3</span> {row.versions}</span>
										<span class="compat-pair"><span class="compat-fw">FW 1.4</span> {row.versions_1_4}</span>
									{:else}
										{row.versions}
									{/if}
								</p>
							{/if}
							{#if row?.notes}
								<p class="compat-note">{row.notes}</p>
							{/if}
						</div>
					</a>
				{:else}
					<div class="pad-card mini-pad-card compat-pad-card">
						<code>{id}</code>
					</div>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

{#if compatibleIds.length}
	<section class="detail-section">
		<h2 class="silk-heading">Compatible with</h2>
		{@render compatibilityCards(compatibleIds, compatRows)}
	</section>
{/if}

{#if launcherIds.length}
	<section class="detail-section">
		<h2 class="silk-heading">Works with</h2>
		{@render compatibilityCards(launcherIds, compatRows)}
	</section>
{/if}

{#if mod.hosts?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Runs in</h2>
		{@render relatedMiniCards(mod.hosts)}
	</section>
{/if}

{#if mod.plugins?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Plugins</h2>
		{@render relatedMiniCards(mod.plugins)}
	</section>
{/if}

{#if mod.requires?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Requires</h2>
		{@render relatedMiniCards(mod.requires)}
	</section>
{/if}

{#if mod.required_by?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Required by</h2>
		{@render relatedMiniCards(mod.required_by)}
	</section>
{/if}

{#if mod.based_on?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Based on</h2>
		{@render relatedMiniCards(mod.based_on)}
	</section>
{/if}

{#if mod.derived?.length}
	<section class="detail-section">
		<h2 class="silk-heading">Builds based on this</h2>
		{@render relatedMiniCards(mod.derived)}
	</section>
{/if}

<style>
/* —— Related Mini-Cards (Requires / Required by / Based on) —— */

.mini-card-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.65rem;
	}

.mini-card-list > li {
		display: flex;
		min-width: 0;
	}

.mini-pad-card {
		flex-direction: row;
		align-items: center;
		justify-content: flex-start;
		padding: 0.65rem 0.75rem;
		gap: 0.75rem;
		height: 100%;
	}

.mini-bezel {
		width: 64px;
		flex-shrink: 0;
		border-width: 2px;
	}

.mini-initials {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.9rem;
		color: var(--mpc-screen-yellow);
	}

.mini-card-info {
		display: grid;
		gap: 0.28rem;
		min-width: 0;
		justify-items: start;
	}

.mini-card-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.28rem;
		align-items: center;
	}

.mini-card-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 110%;
		font-variation-settings: 'wdth' 110, 'wght' 800;
		font-size: 0.95rem;
		line-height: 1.2;
		color: var(--mpc-pad-text);
		overflow-wrap: anywhere;
	}

/* —— Compact Pad-Cards (Compatible with / Works with) —— */

.compat-card-list {
		gap: 0.45rem;
	}

.compat-pad-card {
		padding: 0.55rem 0.75rem;
		gap: 0.75rem;
	}

.compat-bezel {
		width: 64px;
		border-width: 2px;
		border-radius: 5px;
	}

.compat-initials {
		font-size: 0.72rem;
	}

.compat-info {
		flex: 1;
		min-width: 0;
		display: grid;
		gap: 0.14rem;
	}

.compat-title-group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.22rem 0.38rem;
		min-width: 0;
	}

.compat-title {
		font-size: 0.88rem;
		line-height: 1.15;
	}

.compat-chip {
		flex-shrink: 0;
		font-size: 0.62rem;
		padding: 0.06rem 0.34rem;
		border-bottom-width: 2px;
		line-height: 1.15;
		position: relative;
		top: -0.05em;
	}

.compat-version {
		margin: 0;
		font-family: var(--font-screen);
		font-size: 0.72rem;
		line-height: 1.35;
		color: var(--mpc-silkscreen-muted);
		font-variant-numeric: tabular-nums;
		overflow-wrap: anywhere;
	}

.compat-pair {
		display: inline-block;
		margin-right: 0.9em;
	}

.compat-fw {
		font-family: var(--font-sans);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.04em;
	}

.compat-note {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.75rem;
		line-height: 1.35;
		color: var(--mpc-silkscreen-muted);
		overflow-wrap: anywhere;
	}
</style>
