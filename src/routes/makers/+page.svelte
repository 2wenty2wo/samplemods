<script>
	import { base } from '$app/paths';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { sectionLabel, initials } from '$lib/categories.js';
	let { data } = $props();
</script>

<SeoHead title="Makers · Sample Mods" description="The makers behind the MPC Sample community catalog, ordered by number of projects."
	url={absoluteUrl('/makers/', base)} image={defaultShareImage(base)} />
<div class="wrap makers-page">
	<a href="{base}/">← All entries</a>
	<h1>Makers <span>· {data.makers.length}</span></h1>
	<p>The people and teams behind the catalog, ordered by number of projects.</p>
	<ul>
		{#each data.makers as maker (maker.id)}
			<li><a class="maker-row" href="{base}/maker/{maker.id}/">
				{#if maker.avatar}<img src={maker.avatar} alt="" width="48" height="48" loading="lazy" />
				{:else}<span class="monogram" aria-hidden="true">{initials(maker.name)}</span>{/if}
				<div class="identity"><strong>{maker.name}</strong><small>{maker.sections.map(sectionLabel).join(' · ')}</small></div>
				<span class="count">{maker.entry_count} {maker.entry_count === 1 ? 'project' : 'projects'}</span>
			</a></li>
		{/each}
	</ul>
</div>

<style>
	.makers-page { padding-top: 1.5rem; padding-bottom: 2.5rem; }
	h1 { font-family: var(--font-display); }
	h1 span { font-weight: 400; }
	ul { list-style: none; margin: 1.5rem 0 0; padding: 0; border-top: 1px solid var(--mpc-body-recess); }
	.maker-row { display: flex; align-items: center; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--mpc-body-recess); text-decoration: none; color: inherit; }
	.maker-row:hover strong { text-decoration: underline; }
	img, .monogram { width: 48px; height: 48px; border-radius: var(--radius); flex-shrink: 0; }
	.monogram { display: grid; place-items: center; background: var(--mpc-btn-grey); color: var(--mpc-screen-text); font-weight: 700; }
	.identity { min-width: 0; flex: 1; overflow-wrap: anywhere; }
	strong, small { display: block; }
	small { color: var(--mpc-silkscreen-muted); font-size: 0.75rem; }
	.count { font: 0.8rem var(--font-mono); white-space: nowrap; }
</style>
