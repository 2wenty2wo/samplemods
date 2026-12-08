<script>
	import { base } from '$app/paths';
	import CaretIcon from '$lib/CaretIcon.svelte';
	import CheckIcon from '$lib/CheckIcon.svelte';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import BootFirmwareStatus from '$lib/components/BootFirmwareStatus.svelte';
	import CategoryChip from '$lib/components/CategoryChip.svelte';
	import { bootFirmwareState } from '$lib/boots-matrix.js';
	import {
		sectionGlow,
		entryPath,
		githubBootReportIssueUrl,
		initials
	} from '$lib/categories.js';
	import { assetUrl } from '$lib/media.js';
	import { absoluteUrl } from '$lib/seo.js';
	import { effectiveFirmwareLines, formatBootDetailsLines } from '$lib/firmware.js';

	/** Show the ECOSYSTEM summary when an entry has at least this many related links. */
	const ECOSYSTEM_THRESHOLD = 5;
	/** Visible rows per group before SHOW ALL (after hydration). */
	const ROW_CAP = 4;

	/** @typedef {{ checked_by: string, versions: string, notes: string, status?: string, versions_1_4?: string }} CompatRow */

	/** @typedef {{ source?: string, fw14Build?: string | null, only14?: boolean }} CompatMeta */

	/** @type {{
	 *   mod: any,
	 *   byId: Record<string, any>,
	 *   compatibleIds: string[],
	 *   launcherIds: string[],
	 *   bootReportUrl?: string,
	 *   compatRows?: Record<string, CompatRow>,
	 *   compatMeta?: Record<string, CompatMeta>
	 * }} */
	let { mod, byId, compatibleIds, launcherIds, bootReportUrl = '', compatRows, compatMeta = {} } = $props();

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
	const entryUrl = $derived(
		mod?.id && mod?.section ? absoluteUrl(entryPath(mod), base) : ''
	);

	/** @param {string | null | undefined} value */
	function hasBootVersion(value) {
		return typeof value === 'string' && !/^(?:[-–—]|not yet)?$/i.test(value.trim());
	}

	/**
	 * Honest tooltip for a per-firmware launcher chip; never invents positive claims for unknown.
	 * @param {any} launcher
	 * @param {'1.3' | '1.4'} line
	 * @param {'ok' | 'fail' | 'unknown' | 'none'} state
	 * @param {CompatRow | null | undefined} importedRow
	 */
	function bootChipTitle(launcher, line, state, importedRow) {
		if (state === 'fail') return `Didn't boot on ${line}`;
		if (state === 'unknown') return `Not confirmed on ${line} — report boot result`;
		if (state === 'none') return `Not listed on ${line}`;
		const lines = effectiveFirmwareLines(launcher?.firmware_lines);
		const only14 =
			Boolean(compatMeta?.[launcher?.id]?.only14) ||
			(lines.length === 1 && lines[0] === '1.4');
		if (line === '1.4' && only14 && hasBootVersion(importedRow?.versions)) {
			return `Boots on 1.4 (${importedRow.versions})`;
		}
		if (line === '1.4' && hasBootVersion(importedRow?.versions_1_4)) {
			return `Boots on 1.4 (${importedRow.versions_1_4})`;
		}
		if (line === '1.3' && !only14 && hasBootVersion(importedRow?.versions)) {
			return `Boots on 1.3 (${importedRow.versions})`;
		}
		return `Boots on ${line}`;
	}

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
				heading: `Projects built on it (${derived.length})`,
				showAllLabel: `Show all ${derived.length} projects built on it`,
				ids: derived,
				withCompat: false
			});
		}
		if (boots.length || bootReportUrl) {
			list.push({
				key: 'boots',
				heading: boots.length ? `Boots from (${boots.length})` : 'Boots from',
				showAllLabel: `Show all ${boots.length} launchers`,
				ids: boots,
				withCompat: true
			});
		}
		if (requiredBy.length) {
			list.push({
				key: 'required_by',
				heading: `Required by (${requiredBy.length})`,
				showAllLabel: `Show all ${requiredBy.length} projects that need this`,
				ids: requiredBy,
				withCompat: false
			});
		}
		if (compat.length) {
			if (modIsBootLauncher) {
				list.push({
					key: 'compatible',
					heading: `Boots (${compat.length})`,
					showAllLabel: `Show all ${compat.length} projects`,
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
				showAllLabel: `Show all ${hosts.length} apps it runs in`,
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
				showAllLabel: `Show all ${basedOn.length} projects this builds on`,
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
			parts.push(
				`${derivedCount} project${derivedCount === 1 ? '' : 's'} built on it`
			);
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
				parts.push(`boots ${compatCount} project${compatCount === 1 ? '' : 's'}`);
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
	<div class="related-stack mpc-panel" class:hydrated>
		{#if showEcosystem && ecosystemLine}
			<section class="detail-section ecosystem-summary" aria-label="Related projects">
				<h2 class="silk-heading">Related projects</h2>
				<div class="ecosystem-card">
					<p class="ecosystem-line">{ecosystemLine}</p>
				</div>
			</section>
		{/if}

		{#each groups as group (group.key)}
			{@const open = !hydrated || isExpanded(group.key) || group.ids.length <= ROW_CAP}
			{@const hasMatrixLink = group.key === 'boots' || (group.key === 'compatible' && modIsBootLauncher)}
			<section
				class="detail-section related-group"
				class:is-expanded={open}
				data-group={group.key}
			>
				<div class="related-group-head">
					<h2 class="silk-heading">{group.heading}</h2>
					{#if hasMatrixLink}
						<a
							class="related-head-link"
							href="{base}/boots/"
							aria-label="Compare launchers"
						>Compare launchers →</a>
					{/if}
				</div>
				{#if group.ids.length}
				<ul class="related-row-list mpc-tray mpc-tray-list">
					{#each group.ids as id, index}
						{@const rel = byId[id]}
						{@const row = group.withCompat ? compatRows?.[id] : null}
						{@const isBootsRow = group.key === 'boots'}
						{@const importedRow = isBootsRow ? (rel?.imported_compat_row ?? null) : null}
						{@const noBootLines = isBootsRow ? (rel?.no_boot?.[mod.id] ?? []) : []}
						{@const hasBootDetails =
							isBootsRow && Boolean(row?.versions || row?.versions_1_4 || row?.notes || noBootLines.length)}
						{@const capped = index >= ROW_CAP}
						<li class="related-row-item" class:is-capped={capped}>
							{#if rel}
								{@const media = rowMedia(rel)}
								{#if isBootsRow}
									{@const fwLines = effectiveFirmwareLines(rel.firmware_lines)}
									<div
										class="related-row related-row-boots"
										style="--pad-glow: {sectionGlow(rel.section)}"
									>
										<a class="related-row-link" href="{base}{entryPath(rel)}">
											<div class="related-thumb" aria-hidden="true">
												{#if media.src}
													<img
														class="screen-img"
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
											<span class="related-name">{rel.name}</span>
										</a>
										{#if fwLines.length}
											<span class="fw-chips">
												{#each fwLines as line (line)}
													{@const st = bootFirmwareState(rel, mod.id, line, importedRow, mod.firmware_lines)}
													<BootFirmwareStatus
														state={st}
														firmware={line}
														title={bootChipTitle(rel, line, st, importedRow)}
														reportUrl={st === 'unknown'
															? githubBootReportIssueUrl(entryUrl, rel.name, line)
															: ''}
													/>
												{/each}
											</span>
										{/if}
									</div>
								{:else}
									<a
										class="related-row"
										href="{base}{entryPath(rel)}"
										style="--pad-glow: {sectionGlow(rel.section)}"
									>
										<div class="related-thumb" aria-hidden="true">
											{#if media.src}
												<img
													class="screen-img"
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
												<CategoryChip section={rel.section} class="related-chip" />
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
								{/if}
								{#if hasBootDetails}
									{@const okLines = effectiveFirmwareLines(rel.firmware_lines).filter(
										(line) => bootFirmwareState(rel, mod.id, line, importedRow, mod.firmware_lines) === 'ok'
									)}
									{@const summaryLines = formatBootDetailsLines(
										mod.name,
										rel.name,
										row,
										{ ...compatMeta?.[rel.id], only14: rel.firmware_lines?.length === 1 && rel.firmware_lines[0] === '1.4' },
										{ noBootLines, imported: Boolean(importedRow), okLines }
									)}
									{@const sourceUrl = importedRow ? compatMeta?.[rel.id]?.source : ''}
									<details class="boot-details">
										<summary class="boot-details-summary">
											<CaretIcon />
											<span>Details</span>
										</summary>
										<div class="boot-details-body">
											{#each summaryLines as line}
												<p class="boot-summary-line">{line}</p>
											{/each}
											{#if row?.notes}
												<p class="related-note">{row.notes}</p>
											{/if}
											{#if sourceUrl}
												<a
													class="boot-source-link"
													href={sourceUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													Launcher notes <ExternalIcon />
												</a>
											{/if}
										</div>
									</details>
								{/if}
							{:else}
								<div class="related-row related-row-missing">
									<code>{id}</code>
								</div>
							{/if}
						</li>
					{/each}
				</ul>
				{:else if group.key === 'boots'}
					<p class="related-empty mpc-tray">No launcher recorded yet.</p>
				{/if}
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
				{#if group.key === 'boots' && bootReportUrl}
					<a
						class="hw-btn related-show-all boot-report-link"
						href={bootReportUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						Did it boot? Tell us <ExternalIcon />
					</a>
				{/if}
			</section>
		{/each}
	</div>
{/if}

<style>
	.related-stack {
		display: grid;
		gap: 0.95rem;
		padding: 0.95rem 1rem;
	}

	.ecosystem-card {
		display: grid;
		gap: 0.28rem;
		padding: 0.65rem 0.8rem;
		background: var(--mpc-body-light);
		border-left: 3px solid var(--pad-glow, var(--mpc-btn-orange));
		border-radius: 4px;
	}

	.ecosystem-line {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--mpc-silkscreen-muted);
	}

	.related-group {
		gap: 0.45rem;
	}

	.related-group-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.related-head-link {
		font-family: var(--font-sans);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.02em;
		color: var(--mpc-silkscreen-muted);
		text-decoration: none;
		white-space: nowrap;
		transition: color 120ms ease;
	}

	.related-head-link:hover,
	.related-head-link:focus-visible {
		color: var(--mpc-pad-text);
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.related-empty {
		margin: 0;
		padding: 0.52rem 0.65rem;
		font-family: var(--font-sans);
		font-size: 0.76rem;
		line-height: 1.35;
		color: var(--mpc-silkscreen-muted);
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
		padding: 0.44rem 0.6rem;
		text-decoration: none;
		color: inherit;
	}

	.related-row-missing {
		font-size: 0.8rem;
	}

	.related-row-boots {
		gap: 0.45rem;
	}

	.related-row-link {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		color: inherit;
	}

	@media (hover: hover) and (pointer: fine) {
		a.related-row:hover,
		.related-row-boots:has(.related-row-link:hover) {
			background: rgb(27 28 32 / 0.04);
		}
	}

	.related-row-link:focus-visible {
		outline: 2px solid var(--mpc-btn-orange);
		outline-offset: 2px;
		border-radius: 3px;
	}

	.related-thumb {
		width: 36px;
		height: 27px;
		aspect-ratio: 4 / 3;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		overflow: hidden;
		border-radius: 3px;
		border: 1.5px solid var(--mpc-bezel-black);
		background: var(--mpc-screen-bg);
	}

	/* Keep 2px logo pad — global .screen-img.is-logo uses 14%. */
	.related-thumb :global(.screen-img.is-logo) {
		padding: 2px;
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

	.related-title-row :global(.related-chip) {
		flex-shrink: 0;
		font-size: 0.58rem;
		padding: 0.05rem 0.3rem;
		border-bottom-width: 2px;
		line-height: 1.15;
	}

	.fw-chips {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		flex-shrink: 0;
	}

	.boot-details {
		border-top: 1px solid rgb(27 28 32 / 0.08);
		background: color-mix(in srgb, var(--mpc-body-mid) 28%, var(--mpc-body-light));
	}

	.boot-details-summary {
		list-style: none;
		display: flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.3rem 0.6rem;
		font-family: var(--font-sans);
		font-size: 0.66rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--mpc-silkscreen-muted);
		cursor: pointer;
		user-select: none;
		transition: color 120ms ease, background 120ms ease;
	}

	.boot-details-summary::-webkit-details-marker {
		display: none;
	}

	.boot-details-summary :global(.caret-icon) {
		width: 0.68rem;
		height: 0.68rem;
		flex-shrink: 0;
		transition: transform 160ms var(--ease-out);
	}

	.boot-details[open] .boot-details-summary :global(.caret-icon) {
		transform: rotate(90deg);
	}

	@media (hover: hover) and (pointer: fine) {
		.boot-details-summary:hover {
			color: var(--mpc-pad-text);
			background: rgb(27 28 32 / 0.04);
		}
	}

	.boot-details-body {
		display: grid;
		gap: 0.25rem;
		padding: 0.1rem 0.6rem 0.5rem 1.58rem;
	}

	.boot-summary-line {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.72rem;
		font-weight: 600;
		line-height: 1.35;
		color: var(--mpc-pad-text);
	}

	.boot-source-link {
		justify-self: start;
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
		font-family: var(--font-sans);
		font-size: 0.68rem;
		font-weight: 700;
		color: var(--mpc-silkscreen-muted);
		text-decoration: none;
	}

	.boot-source-link:hover,
	.boot-source-link:focus-visible {
		color: var(--mpc-pad-text);
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	@media (prefers-reduced-motion: reduce) {
		.boot-details-summary :global(.caret-icon) {
			transition: none;
		}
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
