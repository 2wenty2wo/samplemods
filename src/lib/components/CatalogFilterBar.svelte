<script>
	import SearchIcon from '$lib/SearchIcon.svelte';
	import CaretIcon from '$lib/CaretIcon.svelte';
	import RockerSwitch from '$lib/components/RockerSwitch.svelte';
	import SectionFilterButtons from '$lib/components/SectionFilterButtons.svelte';
	import {
		SECTIONS,
		sectionGlow,
		sectionLabel,
		sectionExplainer,
		FIRMWARE_FILTERS,
		firmwareFilterLabel,
		firmwareFilterGlow,
		hiddenFilterCount
	} from '$lib/categories.js';

	/** @type {{
	 *   section: string,
	 *   firmware: string,
	 *   sort: string,
	 *   totalMods: number,
	 *   sectionCounts: Record<string, number>,
	 *   firmwareCounts: Record<string, number>,
	 *   filteredCount: number,
	 *   query: string,
	 *   selectSection: (next: string) => void,
	 *   selectFirmware: (next: string) => void,
	 *   onQueryInput?: (next: string) => void,
	 *   resetFilters?: () => void
	 * }} */
	let {
		section,
		firmware = '',
		sort = $bindable('name'),
		totalMods,
		sectionCounts,
		firmwareCounts = {},
		filteredCount,
		query = $bindable(''),
		selectSection,
		selectFirmware,
		onQueryInput,
		resetFilters
	} = $props();

	/** @param {string} next */
	function setQuery(next) {
		query = next;
		onQueryInput?.(next);
	}

	/** Phones: firmware + sort sit behind "More filters"; desktop always shows them. */
	let moreOpen = $state(false);
	const hiddenCount = $derived(hiddenFilterCount({ firmware, sort }));

	/** @type {HTMLDivElement | undefined} */
	let sectionRow = $state();
	/** Which end of the phone's sideways section row is showing, so only the hidden side fades. */
	let rowEdge = $state('start');

	/** @param {Event} e */
	function onRowScroll(e) {
		const g = /** @type {HTMLElement} */ (e.target);
		if (!g.classList?.contains('section-filter-group')) return;
		const max = g.scrollWidth - g.clientWidth;
		rowEdge = g.scrollLeft <= 2 ? 'start' : g.scrollLeft >= max - 2 ? 'end' : 'mid';
	}
	// Phones scroll the section buttons sideways; keep the chosen one in view (e.g. after ?section=games).
	$effect(() => {
		section;
		const group = sectionRow?.querySelector('.section-filter-group');
		const btn = group?.querySelector('[aria-pressed="true"]');
		if (!group || !btn || group.scrollWidth <= group.clientWidth) return;
		const g = group.getBoundingClientRect();
		const b = btn.getBoundingClientRect();
		group.scrollLeft += b.left - g.left - (g.width - b.width) / 2;
	});

	const currentExplainer = $derived(section ? sectionExplainer(section) : '');
	const currentExplainerAccent = $derived(section ? sectionGlow(section) : '');
	const explainerOpen = $derived(Boolean(currentExplainer));

	const firmwareOptions = $derived([
		{ value: '', label: 'All', lit: '#FF8A1E' },
		...FIRMWARE_FILTERS.map((fw) => ({
			value: fw,
			label: firmwareFilterLabel(fw),
			count: firmwareCounts[fw] ?? 0,
			lit: firmwareFilterGlow(fw)
		}))
	]);

	let displayedExplainer = $state('');
	let displayedAccent = $state('');
	let explainerSwapping = $state(false);
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let explainerTimer;

	$effect(() => {
		const nextText = currentExplainer;
		const nextAccent = currentExplainerAccent;
		clearTimeout(explainerTimer);
		if (!nextText) {
			explainerSwapping = false;
			return;
		}
		if (!displayedExplainer) {
			displayedExplainer = nextText;
			displayedAccent = nextAccent;
			explainerSwapping = false;
			return;
		}
		if (nextText === displayedExplainer) {
			displayedAccent = nextAccent;
			explainerSwapping = false;
			return;
		}
		displayedAccent = nextAccent;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			displayedExplainer = nextText;
			return;
		}
		explainerSwapping = true;
		explainerTimer = setTimeout(() => {
			displayedExplainer = nextText;
			explainerSwapping = false;
		}, 95);
		return () => clearTimeout(explainerTimer);
	});
</script>

<search class="filter-bar mpc-panel" aria-label="Filter and sort projects">
	<div class="deck-top-row">
		<div class="deck-top-head">
			<span class="silk-label">SECTION</span>
			<div class="results-inline">
				<p class="results-count" role="status" aria-live="polite">
					Showing <strong>{filteredCount}</strong> of {totalMods} projects
					{#if section}
						in <strong>{sectionLabel(section)}</strong>
					{/if}
					{#if firmware}
						· <strong>{firmwareFilterLabel(firmware)}</strong>
					{/if}
				</p>
				<button
					type="button"
					class="reset-link"
					class:is-hidden={!(section || firmware || query)}
					tabindex={section || firmware || query ? 0 : -1}
					aria-hidden={!(section || firmware || query) ? 'true' : undefined}
					onclick={() => {
						if (resetFilters) {
							resetFilters();
						} else {
							selectSection('');
							selectFirmware('');
							setQuery('');
						}
					}}
				>
					Reset filters
				</button>
			</div>
		</div>

		<div class="section-row" bind:this={sectionRow} data-edge={rowEdge} onscrollcapture={onRowScroll}>
			<SectionFilterButtons
				sections={SECTIONS}
				selected={section}
				totalCount={totalMods}
				counts={sectionCounts}
				onSelect={selectSection}
				layout="grid"
			/>
		</div>

		<div
			class="explainer-wrap"
			data-open={explainerOpen}
			aria-hidden={!explainerOpen ? 'true' : undefined}
		>
			<div class="explainer-inner">
				<p
					class="section-explainer"
					style="--explainer-accent: {displayedAccent || 'var(--mpc-btn-orange)'}"
				>
					<span class="explainer-text" class:is-swapping={explainerSwapping}>
						{displayedExplainer || '\u00a0'}
					</span>
				</p>
			</div>
		</div>
	</div>

	<div class="deck-bottom-row" class:more-open={moreOpen}>
		<div class="deck-field search-field">
			<label class="silk-label" for="mod-search">SEARCH CATALOG</label>
			<div class="deck-search-wrap">
				<SearchIcon />
				<input
					id="mod-search"
					type="search"
					value={query}
					oninput={(e) => setQuery(e.currentTarget.value)}
					placeholder="Filter by name, maker, tag or firmware…"
					autocomplete="off"
					autocapitalize="off"
					spellcheck="false"
					enterkeyhint="search"
				/>
				{#if query}
					<button type="button" class="search-clear" onclick={() => setQuery('')}>
						Clear
					</button>
				{/if}
			</div>
		</div>

		<button
			type="button"
			class="hw-btn more-filters-btn"
			aria-expanded={moreOpen}
			aria-controls="more-filters"
			onclick={() => (moreOpen = !moreOpen)}
		>
			<span class="more-caret"><CaretIcon /></span>
			<span><span class="more-word">More</span> filters</span>
			{#if hiddenCount}
				<span class="more-count">{hiddenCount}<span class="visually-hidden"> on</span></span>
			{/if}
		</button>

		<div class="more-filters" id="more-filters">
		<div class="deck-field fw-field">
			<div class="fw-head">
				<span class="silk-label">FIRMWARE</span>
			</div>
			<RockerSwitch
				ariaLabel="Firmware"
				options={firmwareOptions}
				value={firmware}
				onChange={selectFirmware}
			/>
		</div>

		<div class="deck-field sort-field">
			<label class="silk-label" for="mod-sort">SORT ORDER</label>
			<select id="mod-sort" class="hw-select deck-sort-select" bind:value={sort}>
				<option value="name">Name (A–Z)</option>
				<option value="stars">GitHub stars (most first)</option>
				<option value="updated">Recently updated</option>
			</select>
		</div>
		</div>
	</div>
</search>

<style>
.filter-bar {
		display: grid;
		gap: 0.85rem;
		padding: 0.92rem 1.08rem;
		margin-bottom: 1.35rem;
	}

.deck-top-row {
		display: grid;
		gap: 0.42rem;
	}

.deck-top-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.35rem 0.85rem;
	}

.results-inline {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--mpc-silkscreen-muted);
	}

.results-count {
		margin: 0;
	}

.results-count strong {
		color: var(--mpc-silkscreen);
	}

@media (min-width: 641px) {
		.results-count {
			white-space: nowrap;
		}
	}

.reset-link {
		padding: 0;
		margin: 0;
		line-height: inherit;
		opacity: 1;
		transition: opacity 160ms var(--ease-out);
	}

/* Hit target without growing .deck-top-head (layout height stays text-sized). */
.reset-link::before {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		min-inline-size: var(--target-size, 24px);
		min-block-size: var(--target-size, 24px);
		inline-size: 100%;
		block-size: 100%;
		transform: translate(-50%, -50%);
	}

/* Narrow widths: Reset always on its own row (hidden still reserves height).
   Desktop: share the results row; hide completely when idle. */
.reset-link.is-hidden {
		visibility: hidden;
		pointer-events: none;
	}

@media (max-width: 640px) {
		.deck-top-head {
			flex-direction: row;
			align-items: baseline;
			justify-content: space-between;
			gap: 0.25rem 0.5rem;
		}

		.results-inline {
			flex-direction: row;
			align-items: baseline;
			gap: 0.35rem;
			width: auto;
			min-width: 0;
		}

		.results-count {
			min-block-size: 0;
			line-height: 1.25;
			max-width: 100%;
			overflow-wrap: anywhere;
		}

		.reset-link.is-hidden {
			display: none;
		}
	}

@media (min-width: 641px) {
		.reset-link.is-hidden {
			display: none;
		}
	}

.explainer-wrap {
		display: grid;
		grid-template-rows: 0fr;
		opacity: 0;
		transition:
			grid-template-rows 200ms var(--ease-out),
			opacity 180ms var(--ease-out);
	}

.explainer-wrap[data-open='true'] {
		grid-template-rows: 1fr;
		opacity: 1;
	}

.explainer-inner {
		overflow: hidden;
	}

.section-explainer {
		margin: 0.15rem 0 0;
		padding: 0.45rem 0.75rem;
		background: var(--mpc-body-light);
		border-left: 3px solid var(--explainer-accent, var(--mpc-btn-orange));
		border-radius: 4px;
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--mpc-silkscreen);
		transition: border-left-color 180ms var(--ease-out);
	}

.explainer-text {
		display: block;
		transition:
			opacity 120ms ease,
			transform 160ms var(--ease-out);
	}

.explainer-text.is-swapping {
		opacity: 0;
		transform: translateY(3px);
	}

.deck-bottom-row {
		display: grid;
		grid-template-columns: minmax(220px, 1fr) auto auto;
		align-items: start;
		gap: 0.75rem 0.85rem;
		padding-top: 0.75rem;
		border-top: 1px solid rgb(27 28 32 / 0.14);
	}

.deck-field {
		display: grid;
		gap: 0.34rem;
		min-width: 0;
	}

.fw-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
	}

.deck-search-wrap {
		position: relative;
		display: flex;
		align-items: center;
	}

.deck-search-wrap input[type='search'] {
		width: 100%;
		min-height: 36px;
		font-family: var(--font-sans);
		font-size: 0.86rem;
		color: var(--mpc-screen-text);
		background: var(--mpc-screen-bg);
		border: 2px solid #282b34;
		border-radius: 5px;
		padding: 0.42rem 0.75rem 0.42rem 2.05rem;
		box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.8);
		transition: border-color 120ms ease;
	}

.deck-search-wrap input[type='search']::placeholder {
		color: #848d9f;
	}

.deck-search-wrap input[type='search']:focus-visible {
		border-color: var(--mpc-screen-cyan);
		outline: 2px solid var(--mpc-focus-ring);
		outline-offset: 1px;
		box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.8);
	}

.search-clear {
		position: absolute;
		right: 0.35rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: 24px;
		min-inline-size: 24px;
		background: #232836;
		color: var(--mpc-screen-text);
		border: 1px solid #3a4154;
		border-radius: 4px;
		padding: 0.18rem 0.5rem;
		font-size: 0.68rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

.search-clear::after {
		content: '';
		position: absolute;
		inset: -8px -4px;
	}

@media (prefers-reduced-motion: reduce) {
		.explainer-wrap {
			transition: opacity 140ms ease;
		}

		.explainer-text {
			transition: opacity 120ms ease;
		}

		.explainer-text.is-swapping {
			transform: none;
		}

		.reset-link {
			transition: opacity 140ms ease;
		}
	}

.deck-sort-select {
		min-width: 175px;
		min-height: 36px;
		padding: 0.38rem 0.65rem;
		font-size: 0.82rem;
	}

@media (max-width: 920px) {
		.deck-bottom-row {
			grid-template-columns: 1fr auto;
		}

		.search-field {
			grid-column: 1 / -1;
		}

		.fw-field :global(.rocker) {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

@media (max-width: 640px) {
		.filter-bar {
			padding: 0.8rem 0.85rem;
			gap: 0.65rem;
			margin-bottom: 0.75rem;
		}

		.deck-bottom-row {
			grid-template-columns: 1fr;
			gap: 0.55rem;
			padding-top: 0.6rem;
		}

		.fw-field :global(.rocker) {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.fw-field :global(.rocker-btn) {
			padding: 0.32rem 0.15rem;
			font-size: 0.6rem;
			letter-spacing: 0.02em;
			gap: 0.18rem;
		}

		.fw-field :global(.rocker-btn .r-count) {
			font-size: 0.56rem;
			padding: 0.07rem 0.18rem;
		}

		.deck-sort-select {
			width: 100%;
			min-width: 0;
		}
	}
.section-row,
.more-filters {
		display: contents;
	}

.more-filters-btn {
		display: none;
	}

.more-count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-inline-size: 1.2rem;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		font-weight: 700;
		line-height: 1;
		padding: 0.13rem 0.3rem;
		border-radius: 3px;
		background: var(--mpc-btn-orange);
		color: #1b1d24;
	}

/* Phones: one sideways row of sections, search beside "More filters", firmware + sort folded away. */
@media (max-width: 640px) {
		.filter-bar .deck-top-row :global(.section-filter-group.is-grid) {
			display: flex;
			overflow-x: auto;
			scrollbar-width: none;
			gap: 0.35rem;
			padding: 3px 3px 7px;
			margin: -3px -3px -7px;
			-webkit-mask-image: linear-gradient(to right, #000 calc(100% - 1.5rem), transparent);
			mask-image: linear-gradient(to right, #000 calc(100% - 1.5rem), transparent);
		}

		.section-row[data-edge='mid'] :global(.section-filter-group.is-grid) {
			-webkit-mask-image: linear-gradient(to right, transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent);
			mask-image: linear-gradient(to right, transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent);
		}

		.section-row[data-edge='end'] :global(.section-filter-group.is-grid) {
			-webkit-mask-image: linear-gradient(to right, transparent, #000 1.5rem);
			mask-image: linear-gradient(to right, transparent, #000 1.5rem);
		}

		.filter-bar .deck-top-row :global(.section-filter-group.is-grid::-webkit-scrollbar) {
			display: none;
		}

		.filter-bar .deck-top-row :global(.section-filter-group.is-grid .hw-btn) {
			flex: 0 0 auto;
			width: auto;
			min-block-size: 44px;
			padding: 0.36rem 0.62rem;
			font-size: 0.68rem;
			gap: 0.3rem;
		}

		.deck-bottom-row {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: end;
		}

		.search-field {
			grid-column: 1;
		}

		/* The placeholder says what the box does; keep the label for screen readers only. */
		.search-field .silk-label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		/* Search box and "More filters" share one 44px height. */
		.deck-search-wrap input[type='search'] {
			block-size: 44px;
		}

		.more-filters-btn {
			display: inline-flex;
			align-items: center;
			gap: 0.4rem;
			block-size: 44px;
			min-block-size: 44px;
			padding: 0.4rem 0.7rem;
			font-size: 0.68rem;
			white-space: nowrap;
		}

		.more-filters-btn[aria-expanded='true'] {
			transform: translateY(1px);
			background: linear-gradient(180deg, #4f535d 0%, #5d616c 100%);
			box-shadow:
				inset 0 2px 3px rgb(0 0 0 / 0.3),
				0 1px 0 var(--mpc-silkscreen);
		}

		.more-caret {
			display: inline-flex;
			transition: transform 160ms var(--ease-out);
		}

		.more-filters-btn[aria-expanded='true'] .more-caret {
			transform: rotate(90deg);
			color: var(--mpc-btn-orange);
		}

		.more-filters {
			display: none;
			grid-column: 1 / -1;
		}

		.more-open .more-filters {
			display: grid;
			gap: 0.55rem;
		}
	}

/* Narrowest phones: "Filters" leaves the search box room for its placeholder. */
@media (max-width: 360px) {
	.more-word {
		display: none;
	}
}
</style>
