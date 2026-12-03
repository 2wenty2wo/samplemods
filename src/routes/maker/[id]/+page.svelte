<script>
	import { base } from '$app/paths';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { sectionLabel, initials } from '$lib/categories.js';
	import { formatCatalogDate } from '$lib/format-date.js';
	import EntryCard from '$lib/components/EntryCard.svelte';
	import ReleaseRow from '$lib/components/ReleaseRow.svelte';
	import MakerLinks from '$lib/components/MakerLinks.svelte';
	let { data } = $props();
	const maker = $derived(data.maker);
	let section = $state('');
	let showAll = $state(false);
	let pixelatedUrls = $state({});
	$effect(() => { data.maker.id; section = ''; showAll = false; });
	const projects = $derived(data.projects.filter((entry) => !section || entry.section === section));
	const activity = $derived(showAll ? maker.releases : maker.releases.slice(0, 5));
	function onScreenImageLoad(event, src) {
		if (src && event.currentTarget.naturalWidth <= 640) pixelatedUrls[src] = true;
	}
</script>

<SeoHead title="{maker.name} · Makers · Sample Mods"
	description="Explore {maker.entry_count} MPC Sample projects by {maker.name} and their recorded releases."
	url={absoluteUrl(`/maker/${maker.id}/`, base)} image={defaultShareImage(base)} />

<section class="page-hero-band">
	<div class="wrap maker-hero">
		<a href="{base}/makers/">← All makers</a>
		<div class="maker-identity">
			{#if maker.avatar}<img class="avatar" src={maker.avatar} alt="" width="72" height="72" />
			{:else}<span class="avatar monogram" aria-hidden="true">{initials(maker.name)}</span>{/if}
			<div><p class="kicker">MPC SAMPLE MAKER</p><h1>{maker.name}</h1></div>
		</div>
		{#if maker.bio}<p class="bio">{maker.bio}</p>{/if}
		<MakerLinks links={maker.links} />
		<dl class="maker-stats">
			<div><dt>ENTRIES</dt><dd>{maker.entry_count}</dd></div>
			{#if maker.release_count !== null}<div><dt>RELEASES</dt><dd>{maker.release_count}</dd></div>{/if}
			{#if maker.stars !== null}<div><dt>STARS</dt><dd>{maker.stars}</dd></div>{/if}
			{#if maker.making_since}<div title="First recorded catalog appearance, not the start of the maker's work.">
				<dt>MAKING SINCE <span class="visually-hidden">(first catalog appearance)</span></dt>
				<dd class="since">{formatCatalogDate(maker.making_since)}</dd>
			</div>{/if}
		</dl>
	</div>
</section>

<div class="wrap maker-content">
	<section aria-labelledby="projects-heading">
		<h2 id="projects-heading">Projects <span>· {maker.entry_count} across {maker.sections.map(sectionLabel).join(', ')}</span></h2>
		<div class="section-filters" aria-label="Filter projects by section">
			{#each ['', ...maker.sections] as value}
				<button type="button" class:active={section === value} aria-pressed={section === value} onclick={() => section = value}>
					{value ? sectionLabel(value) : 'All'} · {value ? data.projects.filter((entry) => entry.section === value).length : maker.entry_count}
				</button>
			{/each}
		</div>
		<ul class="card-grid">
			{#each projects as mod (mod.id)}<li><EntryCard {mod} {pixelatedUrls} {onScreenImageLoad} /></li>{/each}
		</ul>
	</section>
	{#if maker.releases.length}
		<section class="activity" aria-labelledby="activity-heading">
			<h2 id="activity-heading">Release activity <span>· {maker.release_count}</span></h2>
			<p class="history-note">Recorded releases for this maker's catalog projects. Shared repositories count once.
				{#if !data.history.complete}Only current release metadata is available in this build.{/if}</p>
			<div id="maker-releases">{#each activity as rel (rel.key)}<ReleaseRow {rel} />{/each}</div>
			{#if maker.releases.length > 5}
				<button type="button" class="show-all" aria-expanded={showAll} aria-controls="maker-releases" onclick={() => showAll = !showAll}>
					{showAll ? 'Show fewer' : `Show all ${maker.releases.length} releases`}
				</button>
			{/if}
		</section>
	{/if}
</div>

<style>
	.page-hero-band { background: var(--mpc-bezel-black); color: var(--mpc-screen-text); padding: 1.5rem 0; }
	.maker-hero { display: grid; gap: 1rem; }
	.maker-hero > a { color: var(--mpc-screen-cyan); width: fit-content; }
	.maker-identity { display: flex; align-items: center; gap: 1rem; min-width: 0; }
	.avatar { width: 72px; height: 72px; flex-shrink: 0; border-radius: var(--radius); }
	.monogram { display: grid; place-items: center; background: var(--mpc-btn-grey); font-weight: 700; font-size: 1.5rem; }
	.kicker { margin: 0; color: var(--mpc-screen-grey); font: 0.7rem var(--font-mono); }
	h1 { margin: 0.25rem 0 0; font-family: var(--font-display); font-size: clamp(1.4rem, 4vw, 2.2rem); overflow-wrap: anywhere; }
	.bio { margin: 0; max-width: 65ch; }
	.maker-stats { display: flex; flex-wrap: wrap; gap: 1.5rem; margin: 0.5rem 0 0; }
	dt { color: var(--mpc-screen-grey); font: 0.7rem var(--font-mono); }
	dd { margin: 0.2rem 0 0; font: 700 1.4rem var(--font-mono); }
	.since { font-size: 1rem; }
	.maker-content { padding-top: 1.5rem; padding-bottom: 2.5rem; }
	h2 { font: 800 1.1rem var(--font-display); }
	h2 span { font-size: 0.9rem; font-weight: 500; }
	.section-filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.2rem; }
	button { padding: 0.5rem 0.8rem; border: 1px solid var(--mpc-btn-grey); border-radius: var(--radius); background: var(--mpc-body-light); color: var(--mpc-silkscreen); cursor: pointer; font: 600 0.8rem var(--font-sans); }
	button.active { background: var(--mpc-btn-orange); }
	.card-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 275px), 1fr)); gap: 1.05rem; }
	.card-grid li { display: flex; min-width: 0; }
	.activity { margin-top: 2.5rem; }
	.history-note { font-size: 0.8rem; color: var(--mpc-silkscreen-muted); }
	#maker-releases { display: grid; gap: 0.75rem; }
	.show-all { margin-top: 1rem; }
</style>
