<script>
	import { withBase } from '#lib/site-paths.js';
	import { entryPath, sectionGlow, sectionLabel, sectionSingular } from '#lib/categories.js';
	import { makerPath } from '#lib/makers.js';
	import { assetUrl } from '#lib/media.js';
	import ProjectSplash from '#lib/components/ProjectSplash.svelte';

	/** @typedef {ReturnType<typeof import('#lib/server/project-suggestions.js').projectSuggestions>} Suggestions */
	/** @type {{ mod: { section: string, author: string }, suggestions: Suggestions }} */
	let { mod, suggestions } = $props();
	const section = $derived(mod.section === 'dev' ? 'developer projects' : sectionLabel(mod.section));
	/** @param {string} tag */
	function featureLabel(tag) {
		if (tag === 'multi-fx') return 'multi-FX';
		return ['eq', 'nam', 'midi', 'fm', 'sdk', 'ui', 'xpj'].includes(tag) ? tag.toUpperCase() : tag;
	}
	const feature = $derived(suggestions.similar[0]?.feature);
	const sharedEffect = $derived(mod.section === 'knob-fx' && feature && suggestions.similar.every(item => item.feature === feature));
	const sectionHref = $derived(`/?section=${sectionSingular(mod.section)}`);
</script>

{#snippet row(
	/** @type {keyof Suggestions} */ kind,
	/** @type {Suggestions['maker']} */ cards,
	/** @type {string} */ title,
	/** @type {string} */ href,
	/** @type {string} */ link
)}
	<section class="suggestion-row">
		<div class="row-head">
			<h2 class="silk-heading hw-band-title">{title}</h2>
			<a href={withBase(href)}>{link} <span aria-hidden="true">→</span></a>
		</div>
		<div class="projects">
			{#each cards as card (card.id)}
				<a class="pad-card" data-suggestion={kind} href={withBase(entryPath(card))} style="--pad-glow: {sectionGlow(card.section)}">
					<span class="bezel-screen" aria-hidden="true">
						{#if card.image}
							<img class="screen-img" src={assetUrl(card.image)} loading="lazy" alt="" />
						{:else}
							<ProjectSplash project={card} />
						{/if}
					</span>
					<strong>{card.name}</strong>
					<span class="credit">
						{#if kind === 'maker'}
							{sectionLabel(card.section)}{card.feature ? ` · ${featureLabel(card.feature)}` : ''}
						{:else}
							by {card.author}
						{/if}
					</span>
				</a>
			{/each}
		</div>
	</section>
{/snippet}

{#if suggestions.maker.length || suggestions.similar.length || suggestions.other.length}
	<div class="wrap suggestions">
		{#if suggestions.maker.length}
			{@render row('maker', suggestions.maker, `More by ${mod.author}`, makerPath(mod.author), 'All projects')}
		{/if}
		{#if suggestions.similar.length}
			{@render row('similar', suggestions.similar, sharedEffect && feature ? `More ${featureLabel(feature)}${feature === 'multi-fx' ? '' : ' effects'}` : `Similar ${section}`, sectionHref, `All ${section}`)}
		{:else if suggestions.other.length}
			{@render row('other', suggestions.other, `Other ${section}`, sectionHref, `All ${section}`)}
		{/if}
	</div>
{/if}

<style>
	.suggestion-row + .suggestion-row {
		margin-top: 1.8rem;
		padding-top: 1rem;
		border-top: 1px solid var(--mpc-divider-strong);
	}
	.row-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0 0.75rem;
		margin-bottom: 0.5rem;
	}
	h2 {
		overflow-wrap: anywhere;
	}
	.row-head a {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		color: var(--mpc-silkscreen-muted);
		font-weight: 700;
		font-size: 0.875rem;
		text-decoration: none;
	}
	.row-head a:hover, .row-head a:focus-visible { text-decoration: underline; }
	.projects {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}
	.pad-card {
		justify-content: flex-start;
		gap: 0.25rem;
		padding: 0.7rem 0.7rem 0.85rem;
		overflow-wrap: anywhere;
	}
	.bezel-screen {
		aspect-ratio: 16 / 9;
		margin-bottom: 0.4rem;
		container-type: size;
	}
	/* Short screens occur on narrow phones and just above the four-column breakpoint. */
	@container (height < 110px) {
		.bezel-screen :global(.splash-fallback) { padding: 0.25rem 0.4rem; line-height: 1.15; }
		.bezel-screen :global(.splash-title) { font-size: clamp(0.75rem, 15cqh, 1rem); }
		.bezel-screen :global(.splash-topbar) { padding-bottom: 0.125rem; }
		.bezel-screen :global(.splash-footer) { padding-top: 0.125rem; }
	}
	.screen-img { min-height: 0; }
	strong { font-size: 1.0625rem; line-height: 1.25; }
	.credit { color: var(--mpc-pad-author); font-size: 0.875rem; }
	@media (max-width: 850px) {
		.projects { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.875rem 0.625rem; }
		.pad-card { padding: 0.45rem 0.45rem 0.625rem; }
		.bezel-screen { aspect-ratio: 4 / 3; margin-bottom: 0.25rem; }
		strong { font-size: 0.875rem; }
		.credit, .row-head a { font-size: 0.8125rem; }
	}
</style>
