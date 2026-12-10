<script>
	import SectionIcon from '$lib/SectionIcon.svelte';
	import { sectionGlow, sectionLabel } from '$lib/categories.js';

	/** @type {{
	 *   sections: string[],
	 *   selected: string,
	 *   totalCount: number,
	 *   counts: Record<string, number>,
	 *   onSelect: (next: string) => void,
	 *   layout?: 'grid' | 'wrap' | 'compact',
	 *   ariaLabel?: string
	 * }} */
	let {
		sections,
		selected,
		totalCount,
		counts,
		onSelect,
		layout = 'wrap',
		ariaLabel = 'Section'
	} = $props();
</script>

<div class="section-filter-group is-{layout}" role="group" aria-label={ariaLabel}>
	<button
		type="button"
		class="hw-btn"
		style="--btn-lit: #FF8A1E"
		aria-pressed={selected === ''}
		onclick={() => onSelect('')}
	>
		<SectionIcon section="all" />
		<span>All</span>
		<span class="btn-count">{totalCount}</span>
	</button>
	{#each sections as cat (cat)}
		<button
			type="button"
			class="hw-btn"
			style="--btn-lit: {sectionGlow(cat)}"
			aria-pressed={selected === cat}
			onclick={() => onSelect(cat)}
		>
			<SectionIcon section={cat} />
			<span>{cat === 'dev' ? 'Dev' : sectionLabel(cat)}</span>
			<span class="btn-count">{counts[cat] ?? 0}</span>
		</button>
	{/each}
</div>

<style>
	.section-filter-group.is-grid {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.section-filter-group.is-grid .hw-btn {
		width: 100%;
		padding: 0.44rem 0.4rem;
		font-size: 0.72rem;
		white-space: nowrap;
	}

	.section-filter-group.is-wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.section-filter-group.is-compact {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.section-filter-group.is-compact .hw-btn {
		padding: 0.34rem 0.62rem;
		font-size: 0.72rem;
		gap: 0.35rem;
	}

	.btn-count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		font-weight: 700;
		line-height: 1;
		opacity: 0.84;
		padding: 0.13rem 0.32rem;
		border-radius: 3px;
		background: rgb(0 0 0 / 0.22);
	}

	.hw-btn[aria-pressed='true'] .btn-count {
		background: rgb(0 0 0 / 0.16);
		opacity: 0.95;
	}

	@media (max-width: 1120px) {
		.section-filter-group.is-grid .hw-btn {
			padding: 0.42rem 0.25rem;
			font-size: 0.68rem;
			letter-spacing: 0.04em;
			gap: 0.25rem;
		}
	}

	@media (max-width: 920px) {
		.section-filter-group.is-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.section-filter-group.is-grid .hw-btn {
			padding: 0.44rem 0.4rem;
			font-size: 0.72rem;
			letter-spacing: 0.07em;
			gap: 0.35rem;
		}
	}

	@media (max-width: 640px) {
		.section-filter-group.is-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 0.32rem;
		}

		.section-filter-group.is-grid .hw-btn {
			padding: 0.36rem 0.2rem;
			font-size: 0.64rem;
			letter-spacing: 0.03em;
			gap: 0.2rem;
		}

		.section-filter-group.is-grid .btn-count {
			font-size: 0.58rem;
			padding: 0.08rem 0.22rem;
		}
	}
</style>
