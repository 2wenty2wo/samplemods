<script>
	import GithubLogo from '$lib/GithubLogo.svelte';
	import DiscordLogo from '$lib/DiscordLogo.svelte';
	import YoutubeLogo from '$lib/YoutubeLogo.svelte';
	import RedditLogo from '$lib/RedditLogo.svelte';
	import XLogo from '$lib/XLogo.svelte';
	import InstagramLogo from '$lib/InstagramLogo.svelte';
	import BandcampLogo from '$lib/BandcampLogo.svelte';
	import Globe from '$lib/Globe.svelte';

	/** @type {{ links?: Record<string, string> }} */
	let { links = {} } = $props();

	const brands = {
		github: [GithubLogo, 'GitHub'],
		website: [Globe, 'Website'],
		discord: [DiscordLogo, 'Discord'],
		youtube: [YoutubeLogo, 'YouTube'],
		reddit: [RedditLogo, 'Reddit'],
		x: [XLogo, 'X'],
		instagram: [InstagramLogo, 'Instagram'],
		bandcamp: [BandcampLogo, 'Bandcamp']
	};

	const entries = $derived(
		Object.entries(links ?? {}).filter(([key, href]) => Boolean(brands[key] && href))
	);
</script>

{#if entries.length}
	<div class="maker-links">
		{#each entries as [key, href] (key)}
			{@const Icon = brands[key][0]}
			<a class="maker-link-pill" href={href} target="_blank" rel="noopener noreferrer">
				<Icon /><span>{brands[key][1]}</span>
			</a>
		{/each}
	</div>
{/if}

<style>
	.maker-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-top: 0.65rem;
	}

	.maker-link-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-block-size: var(--target-size, 24px);
		padding: 0.32rem 0.68rem;
		background: #141720;
		color: var(--mpc-screen-white);
		border: 1px solid #353b4c;
		border-radius: 5px;
		font-family: var(--font-sans);
		font-size: 0.78rem;
		font-weight: 700;
		line-height: 1.2;
		text-decoration: none;
		transition: border-color 120ms var(--ease-out), background-color 120ms var(--ease-out);
	}

	.maker-link-pill :global(svg) {
		color: var(--mpc-screen-cyan);
		margin-right: 0;
		width: 15px;
		height: 15px;
	}

	.maker-link-pill:hover {
		border-color: var(--mpc-screen-cyan);
		background: #1a1f2c;
		color: var(--mpc-screen-white);
		text-decoration: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.maker-link-pill {
			transition: none;
		}
	}
</style>
