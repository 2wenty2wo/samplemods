<script>
	import { browser } from '$app/env';
	import { goto } from '$app/navigation';
	import { withBase } from '#lib/site-paths.js';
	import { SITE_NAME } from '#lib/site.js';

	let { data } = $props();
	const target = $derived(withBase(`/?section=${data.sectionParam}`));

	$effect(() => {
		if (browser) goto(target, { replace: true });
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
