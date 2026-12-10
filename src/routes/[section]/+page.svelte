<script>
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { SITE_NAME } from '$lib/site.js';

	let { data } = $props();
	const target = $derived(`${base}/?section=${data.sectionParam}`);

	$effect(() => {
		if (browser) goto(target, { replaceState: true });
	});
</script>

<svelte:head>
	<title>Redirecting · {SITE_NAME}</title>
	<meta http-equiv="refresh" content="0;url={target}" />
	<meta name="robots" content="noindex" />
	<link rel="canonical" href={target} />
</svelte:head>

<p class="wrap redirect-copy"><a href={target}>Continue to the catalog</a></p>

<style>
	.redirect-copy {
		padding: 2rem 0;
	}
</style>
