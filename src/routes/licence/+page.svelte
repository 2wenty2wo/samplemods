<script>
	import { withBase, basePath } from '#lib/site-paths.js';
	import { onMount } from 'svelte';
	import { CATALOG_GITHUB_REPO } from '#lib/categories.js';
	import { SITE_NAME } from '#lib/site.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';

	const cc = 'https://creativecommons.org/licenses/by/4.0/';
	const credit = `Catalog data from ${SITE_NAME} (${absoluteUrl('/')}) under CC BY 4.0 (${cc})`;
	let canCopy = $state(false);
	let feedback = $state('');

	onMount(() => {
		canCopy = !!navigator.clipboard?.writeText;
	});

	async function copyCredit() {
		try {
			await navigator.clipboard.writeText(credit);
			feedback = 'Credit copied.';
		} catch {
			feedback = 'Select the credit above and copy it manually.';
		}
	}
</script>

<SeoHead
	title={`Licence · ${SITE_NAME}`}
	description={`How to reuse ${SITE_NAME} catalog data, give credit and check which material belongs to others.`}
	url={absoluteUrl('/licence/', basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="Licence">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/')}>← Catalog</a>
		</div>
		<div class="mpc-hero-screen">
			<p class="mpc-hero-kicker">{SITE_NAME}</p>
			<h1 class="mpc-hero-title">Licence</h1>
			<p class="mpc-hero-lead">You can reuse our catalog data with credit. The projects themselves have their own terms.</p>
		</div>
	</div>
</section>

<div class="wrap info-grid">
	<article class="info-card mpc-panel">
		<h2>Reusing catalog data</h2>
		<p>
			You can share and adapt our listings, descriptions and compiled metadata, including in
			commercial projects, under <a href={cc}>Creative Commons Attribution 4.0 (CC BY 4.0)</a>.
			This covers the data we write and compile, not everything in the <a href={withBase('/catalog.json')}>JSON catalog</a>.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>How to credit {SITE_NAME}</h2>
		<p>
			Link to <a href={absoluteUrl('/')}>{SITE_NAME}</a> and <a href={cc}>CC BY 4.0</a>.
			If you changed the data, add a short note such as “Descriptions shortened”.
		</p>
		<p id="credit" class="mpc-tray">{credit}</p>
		{#if canCopy}
			<div class="credit-actions">
				<button type="button" class="hw-action-btn grey" onclick={copyCredit}>Copy credit</button>
				<span role="status">{feedback}</span>
			</div>
		{/if}
	</article>

	<article class="info-card mpc-panel">
		<h2>Projects and third-party material</h2>
		<p>
			Our licence doesn’t cover project downloads, screenshots, splash images, logos, READMEs,
			release notes, project names or trademarks. These belong to their respective owners.
			Check the maker’s terms or ask the rights holder before reusing them.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Website code and design</h2>
		<p>
			All rights reserved. You can view the source and contribute changes. You need written
			permission to copy, redistribute or host the site or its design in whole or in substantial part.
		</p>
		<p><a href="https://github.com/{CATALOG_GITHUB_REPO}/blob/main/LICENSE">Read the full {SITE_NAME} licence</a>.</p>
	</article>
</div>

<style>
	#credit {
		padding: 0.7rem 0.9rem;
		font-family: var(--font-mono);
		font-size: 0.9rem;
		overflow-wrap: anywhere;
		user-select: all;
	}

	.credit-actions {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.75rem;
		color: var(--mpc-copy-ink);
	}
</style>
