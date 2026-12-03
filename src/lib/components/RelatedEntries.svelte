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

	/** Show the ECOSYSTEM summary when an entry has at least this many related links. */
	const ECOSYSTEM_THRESHOLD = 5;
	/** Visible rows per group before SHOW ALL (after hydration). */
	const ROW_CAP = 4;

	/** @typedef {{ checked_by: string, versions: string, notes: string, status?: string, versions_1_4?: string }} CompatRow */

	/** @type {{
	 *   mod: any,
	 *   byId: Record<string, any>,
	 *   compatibleIds: string[],
	 *   launcherIds: string[],
	 *   compatRows?: Record<string, CompatRow>
	 * }} */
	let { mod, byId, compatibleIds, launcherIds, compatRows } = $props();

	/** @type {Record<string, boolean>} */
	let expanded = $state({});
	/** Cap / SHOW ALL only after mount so SSR and no-JS show every row. */
	let hydrated = $state(false);

	$effect(() => {
		mod.id;
		expanded = {};
	});

	$effect(() => {
		hydrated = true;
	});

	const modIsBootLauncher = $derived(
		mod?.section === 'tools' && (mod.tags ?? []).includes('boot-menu')
	);

	/** @param {{ logo?: string | null, screenshots?: string[] }} entry */
	function rowMedia(entry) {
		if (entry.screenshots?.length) {
			return { kind: 'shot', src: assetUrl(entry.screenshots[0]) };
		}
		if (entry.logo) {
			return { kind: 'logo', src: assetUrl(entry.logo) };
		}
		return { kind: 'splash', src: null };
	}

	/**
	 * @param {string[]} ids
	 * @returns {string[]}
	 */
	function knownIds(ids) {
		return (ids ?? []).filter((id) => Boolean(id));
	}

	const groups = $derived.by(() => {
		/** @type {Array<{ key: string, heading: string, showAllLabel: string, ids: string[], withCompat: boolean }>} */
		const list = [];
		const plugins = knownIds(mod.plugins);
		const derived = knownIds(mod.derived);
		const boots = knownIds(launcherIds);
		const requiredBy = knownIds(mod.required_by);
		const compat = knownIds(compatibleIds);
		const hosts = knownIds(mod.hosts);
		const requires = knownIds(mod.requires);
		const basedOn = knownIds(mod.based_on);

		if (plugins.length) {
			list.push({
				key: 'plugins',
				heading: `Plugins (${plugins.length})`,
				showAllLabel: `Show all ${plugins.length} plugins`,
				ids: plugins,
				withCompat: false
			});
		}
		if (derived.length) {
			list.push({
				key: 'derived',
				heading: `OSes built on it (${derived.length})`,
				showAllLabel: `Show all ${derived.length} OSes built on it`,
				ids: derived,
				withCompat: false
			});
		}
		if (boots.length) {
			list.push({
				key: 'boots',
				heading: `Boots from (${boots.length})`,
				showAllLabel: `Show all ${boots.length} launchers`,
				ids: boots,
				withCompat: true
			});
		}
		if (requiredBy.length) {
			list.push({
				key: 'required_by',
				heading: `Required by (${requiredBy.length})`,
				showAllLabel: `Show all ${requiredBy.length} dependents`,
				ids: requiredBy,
				withCompat: false
			});
		}
		if (compat.length) {
			if (modIsBootLauncher) {
				list.push({
					key: 'compatible',
					heading: `Boots (${compat.length})`,
					showAllLabel: `Show all ${compat.length} entries`,
					ids: compat,
					withCompat: true
				});
			} else {
				list.push({
					key: 'compatible',
					heading: `Works with (${compat.length})`,
					showAllLabel: `Show all ${compat.length} companions`,
					ids: compat,
					withCompat: true
				});
			}
		}
		if (hosts.length) {
			list.push({
				key: 'hosts',
				heading: `Runs in (${hosts.length})`,
				showAllLabel: `Show all ${hosts.length} hosts`,
				ids: hosts,
				withCompat: false
			});
		}
		if (requires.length) {
			list.push({
				key: 'requires',
				heading: `Requires (${requires.length})`,
				showAllLabel: `Show all ${requires.length} requirements`,
				ids: requires,
				withCompat: false
			});
		}
		if (basedOn.length) {
			list.push({
				key: 'based_on',
				heading: `Based on (${basedOn.length})`,
				showAllLabel: `Show all ${basedOn.length} bases`,
				ids: basedOn,
				withCompat: false
			});
		}
		return list;
	});

	const relatedTotal = $derived.by(() => {
		const ids = new Set();
		for (const group of groups) {
			for (const id of group.ids) ids.add(id);
		}
		return ids.size;
	});

	const showEcosystem = $derived(relatedTotal >= ECOSYSTEM_THRESHOLD);

	const ecosystemLine = $derived.by(() => {
		/** @type {string[]} */
		const parts = [];
		const pluginCount = knownIds(mod.plugins).length;
		const derivedCount = knownIds(mod.derived).length;
		const launcherCount = knownIds(launcherIds).length;
		const requiredIds = knownIds(mod.required_by);
		const compatCount = knownIds(compatibleIds).length;
		const hostCount = knownIds(mod.hosts).length;
		const requiresCount = knownIds(mod.requires).length;
		const basedOnCount = knownIds(mod.based_on).length;

		if (pluginCount) {
			parts.push(`${pluginCount} plugin${pluginCount === 1 ? '' : 's'}`);
		}
		if (derivedCount) {
			parts.push(`${derivedCount} OS${derivedCount === 1 ? '' : 'es'} built on it`);
		}
		if (launcherCount) {
			parts.push(`boots from ${launcherCount} launcher${launcherCount === 1 ? '' : 's'}`);
		}
		if (requiredIds.length) {
			const entries = requiredIds.map((id) => byId[id]).filter(Boolean);
			const allDev = entries.length > 0 && entries.every((entry) => entry.section === 'dev');
			const allMods = entries.length > 0 && entries.every((entry) => entry.section === 'mods');
			if (allDev) {
				parts.push(
					`${requiredIds.length} companion SDK${requiredIds.length === 1 ? '' : 's'}`
				);
			} else if (allMods) {
				parts.push(`${requiredIds.length} add-on${requiredIds.length === 1 ? '' : 's'}`);
			} else {
				parts.push(`required by ${requiredIds.length}`);
			}
		}
		if (compatCount) {
			if (modIsBootLauncher) {
				parts.push(`boots ${compatCount} entr${compatCount === 1 ? 'y' : 'ies'}`);
			} else {
				parts.push(
					`${compatCount} compatible companion${compatCount === 1 ? '' : 's'}`
				);
			}
		}
		if (hostCount) {
			parts.push(`runs in ${hostCount}`);
		}
		if (requiresCount) {
			parts.push(`requires ${requiresCount}`);
		}
		if (basedOnCount) {
			parts.push(`based on ${basedOnCount}`);
		}
		return parts.join(' · ');
	});

	/** @param {string} key */
	function isExpanded(key) {
		return Boolean(expanded[key]);
	}

	/** @param {string} key */
	function toggleGroup(key) {
		expanded = { ...expanded, [key]: !expanded[key] };
	}
</script>

{#if showEcosystem || groups.length}
	<div class="related-stack" class:hydrated>
		{#if showEcosystem && ecosystemLine}
			<section class="detail-section ecosystem-summary" aria-label="Ecosystem">
				<h2 class="silk-heading">Ecosystem</h2>
				<div class="ecosystem-card">
					<p class="ecosystem-title">{mod.name} ecosystem</p>
					<p class="ecosystem-line">{ecosystemLine}</p>
				</div>
			</section>
		{/if}

		{#each groups as group (group.key)}
			{@const open = !hydrated || isExpanded(group.key) || group.ids.length <= ROW_CAP}
			<section
				class="detail-section related-group"
				class:is-expanded={open}
				data-group={group.key}
			>
				<h2 class="silk-heading">{group.heading}</h2>
				{#if group.key === 'boots' || (group.key === 'compatible' && modIsBootLauncher)}
					<p class="hw-band-sub">
						<a href="{base}/boots/">See the full launcher matrix →</a>
					</p>
				{/if}
				<ul class="related-row-list">
					{#each group.ids as id, index}
						{@const rel = byId[id]}
						{@const row = group.withCompat ? compatRows?.[id] : null}
						{@const capped = index >= ROW_CAP}
						<li class="related-row-item" class:is-capped={capped}>
							{#if rel}
								{@const media = rowMedia(rel)}
								<a
									class="related-row"
									href="{base}{entryPath(rel)}"
									style="--pad-glow: {sectionGlow(rel.section)}"
								>
									<div class="related-thumb" aria-hidden="true">
										{#if media.src}
											<img
												class="related-thumb-img"
												class:is-logo={media.kind === 'logo'}
												src={media.src}
												alt=""
												loading="lazy"
												width="36"
												height="27"
											/>
										{:else}
											<span class="related-initials">{initials(rel.name)}</span>
										{/if}
									</div>
									<div class="related-main">
										<div class="related-title-row">
											<span class="related-name">{rel.name}</span>
											<span class="chip chip-category related-chip"
												>{sectionSingularLabel(rel.section)}</span
											>
										</div>
										{#if row?.versions}
											<p class="related-meta">
												{#if row.checked_by.startsWith('Tested') && !['Not yet', '–'].includes(row.status ?? '')}<CheckIcon />{/if}
												{#if row.versions_1_4}
													<span class="compat-pair"
														><span class="compat-fw">FW 1.3</span> {row.versions}</span
													>
													<span class="compat-pair"
														><span class="compat-fw">FW 1.4</span> {row.versions_1_4}</span
													>
												{:else}
													{row.versions}
												{/if}
											</p>
										{/if}
										{#if row?.notes}
											<p class="related-note">{row.notes}</p>
										{/if}
									</div>
								</a>
							{:else}
								<div class="related-row related-row-missing">
									<code>{id}</code>
								</div>
							{/if}
						</li>
					{/each}
				</ul>
				{#if hydrated && group.ids.length > ROW_CAP}
					<button
						type="button"
						class="hw-btn related-show-all"
						aria-expanded={open}
						onclick={() => toggleGroup(group.key)}
					>
						{open ? 'Show fewer' : group.showAllLabel}
						<span class="related-show-caret" aria-hidden="true">{open ? '▴' : '▾'}</span>
					</button>
				{/if}
			</section>
		{/each}
	</div>
{/if}

<style>
	.related-stack {
		display: grid;
		gap: 0.85rem;
	}

	.ecosystem-card {
		display: grid;
		gap: 0.28rem;
		padding: 0.72rem 0.85rem;
		background: color-mix(in srgb, var(--mpc-body-mid) 55%, var(--mpc-body-light));
		border: 1px solid var(--mpc-body-recess);
		border-radius: 6px;
	}

	.ecosystem-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 110%;
		font-variation-settings: 'wdth' 110, 'wght' 800;
		font-size: 0.95rem;
		line-height: 1.2;
		color: var(--mpc-pad-text);
	}

	.ecosystem-line {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--mpc-silkscreen-muted);
	}

	.related-group {
		gap: 0.55rem;
	}

	.related-row-list {
		list-style: none;
		margin: 0;
		padding: 0;
		border: 1px solid var(--mpc-body-recess);
		border-radius: 6px;
		background: color-mix(in srgb, var(--mpc-body-mid) 35%, var(--mpc-body-light));
		overflow: hidden;
	}

	.related-row-item + .related-row-item {
		border-top: 1px solid var(--mpc-body-recess);
	}

	/* Cap only after JS hydration so no-JS / SSR keeps every row visible. */
	.related-stack.hydrated .related-group:not(.is-expanded) .related-row-item.is-capped {
		display: none;
	}

	.related-row {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		min-width: 0;
		padding: 0.42rem 0.55rem;
		text-decoration: none;
		color: inherit;
	}

	.related-row-missing {
		font-size: 0.8rem;
	}

	@media (hover: hover) and (pointer: fine) {
		a.related-row:hover {
			background: color-mix(in srgb, var(--mpc-body-mid) 55%, var(--mpc-body-light));
		}
	}

	.related-thumb {
		width: 36px;
		height: 27px;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		overflow: hidden;
		border-radius: 3px;
		border: 1px solid var(--mpc-silkscreen);
		background: var(--mpc-bezel-black);
	}

	.related-thumb-img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		display: block;
	}

	.related-thumb-img.is-logo {
		object-fit: contain;
		padding: 2px;
		background: var(--mpc-bezel-black);
	}

	.related-initials {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.55rem;
		line-height: 1;
		color: var(--mpc-screen-yellow);
	}

	.related-main {
		flex: 1;
		min-width: 0;
		display: grid;
		gap: 0.08rem;
	}

	.related-title-row {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		min-width: 0;
	}

	.related-name {
		flex: 1;
		min-width: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 110%;
		font-variation-settings: 'wdth' 110, 'wght' 800;
		font-size: 0.84rem;
		line-height: 1.2;
		color: var(--mpc-pad-text);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.related-chip {
		flex-shrink: 0;
		font-size: 0.58rem;
		padding: 0.05rem 0.3rem;
		border-bottom-width: 2px;
		line-height: 1.15;
	}

	.related-meta,
	.related-note {
		margin: 0;
		font-size: 0.68rem;
		line-height: 1.3;
		color: var(--mpc-silkscreen-muted);
		overflow-wrap: anywhere;
	}

	.related-meta {
		font-family: var(--font-screen);
		font-variant-numeric: tabular-nums;
	}

	.related-note {
		font-family: var(--font-sans);
	}

	.compat-pair {
		display: inline-block;
		margin-right: 0.7em;
	}

	.compat-fw {
		font-family: var(--font-sans);
		font-size: 0.58rem;
		font-weight: 700;
		letter-spacing: 0.04em;
	}

	.related-show-all {
		width: 100%;
		justify-content: center;
		margin-top: 0.1rem;
		font-size: 0.68rem;
		padding: 0.38rem 0.7rem;
		gap: 0.28rem;
	}

	.related-show-caret {
		font-size: 0.78em;
		line-height: 1;
	}
</style>
