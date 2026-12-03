<script>
	import GithubLogo from '$lib/GithubLogo.svelte';
	import DiscordLogo from '$lib/DiscordLogo.svelte';
	import YoutubeLogo from '$lib/YoutubeLogo.svelte';
	import RedditLogo from '$lib/RedditLogo.svelte';
	import InstagramLogo from '$lib/InstagramLogo.svelte';
	import BandcampLogo from '$lib/BandcampLogo.svelte';
	import Globe from '$lib/Globe.svelte';
	let { links } = $props();
	const brands = {
		github: [GithubLogo, 'GitHub'], website: [Globe, 'Website'], discord: [DiscordLogo, 'Discord'],
		youtube: [YoutubeLogo, 'YouTube'], reddit: [RedditLogo, 'Reddit'],
		instagram: [InstagramLogo, 'Instagram'], bandcamp: [BandcampLogo, 'Bandcamp']
	};
</script>

<div class="maker-links">
	{#each Object.entries(links) as [key, href]}
		{@const Icon = brands[key][0]}
		<a href={href} target="_blank" rel="noopener noreferrer"><Icon />{brands[key][1]}</a>
	{/each}
</div>

<style>
	.maker-links { display: flex; flex-wrap: wrap; gap: 0.5rem; }
	a { display: inline-flex; align-items: center; padding: 0.35rem 0.65rem; border: 1px solid var(--mpc-btn-grey); border-radius: var(--radius); color: var(--mpc-screen-cyan); font-size: 0.85rem; font-weight: 700; }
</style>
