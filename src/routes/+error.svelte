<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { SITE_NAME } from '$lib/site.js';
	import { SECTIONS, sectionLabel, sectionSingular } from '$lib/categories.js';
	import SearchIcon from '$lib/SearchIcon.svelte';

	const is404 = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} · {SITE_NAME}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="mpc-hero-band error-hero-band" aria-label={is404 ? 'Page not found' : 'Error'}>
	<div class="mpc-hero-inner">
		<div class="mpc-hero-screen error-screen">
			<div class="error-rays" aria-hidden="true"></div>
			<div class="error-mascot-slot" aria-hidden="true">
				<img class="error-mascot-img" src="{base}/mascots/shrug.svg" alt="" width="1212" height="1207" />
			</div>
			<div class="error-kicker-row">
				<p class="mpc-hero-kicker">ERROR {page.status}</p>
				<p class="error-path">{page.url.pathname}</p>
			</div>
			{#if is404}
				<h1 class="mpc-hero-title">Page not found</h1>
				<p class="mpc-hero-lead">
					That page isn’t in the catalog. Search for a project below or jump straight to a section.
				</p>
			{:else}
				<h1 class="mpc-hero-title">Something went wrong</h1>
				<p class="mpc-hero-lead">
					{page.error?.message ?? 'Something went wrong loading this page.'}
				</p>
			{/if}
		</div>
	</div>
</section>

<div class="wrap">
	<div class="error-deck mpc-panel">
		{#if is404}
			<form class="error-search" method="get" action="{base}/">
				<label class="silk-label" for="error-search">SEARCH CATALOG</label>
				<div class="error-search-row">
					<div class="deck-search-wrap">
						<SearchIcon />
						<input
							id="error-search"
							type="search"
							name="q"
							placeholder="Filter by name, maker, tag or firmware…"
							autocomplete="off"
							autocapitalize="off"
							spellcheck="false"
							enterkeyhint="search"
						/>
					</div>
					<button type="submit" class="hw-action-btn orange">Search catalog</button>
				</div>
			</form>
		{/if}

		<div class="error-browse" class:has-divider={is404}>
			{#if is404}
				<span class="silk-label error-browse-label">OR BROWSE</span>
			{/if}
			<div class="error-browse-btns">
				<a class="hw-action-btn blue" href="{base}/">All projects</a>
				<a class="hw-btn" href="{base}/releases/">Latest releases</a>
				<a class="hw-btn" href="{base}/makers/">Makers</a>
				<a class="hw-btn" href="{base}/boots/">Launchers</a>
				{#each SECTIONS as sec (sec)}
					<a class="hw-btn" href="{base}/?section={sectionSingular(sec)}"
						>{sec === 'dev' ? 'Dev' : sectionLabel(sec)}</a
					>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	/* Same peek as the home hero: rays behind, shrugging mascot breaking out of the top. */
	.error-hero-band {
		padding-top: 4rem;
		overflow-x: clip;
	}

	.error-screen {
		position: relative;
		padding-right: 330px;
	}

	.error-screen > :not(.error-rays, .error-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.error-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 170px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.error-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 20px;
		top: -58px;
		bottom: 0;
		width: 320px;
		overflow: hidden;
		pointer-events: none;
	}

	.error-mascot-img {
		position: absolute;
		right: 12px;
		top: 0;
		height: 260px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	@media (max-width: 640px) {
		.error-hero-band {
			padding-top: 1.05rem;
		}

		.error-screen {
			padding-right: 150px;
		}

		/* Rays fan out from the mascot's middle. */
		.error-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 78px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		/* Plenty of height on phones: sit him inside the box, vertically centred. */
		.error-mascot-slot {
			right: 8px;
			top: 0;
			width: 140px;
			overflow: visible;
		}

		.error-mascot-img {
			right: 0;
			top: 50%;
			transform: translateY(-50%);
			height: 97px;
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.error-kicker-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.5rem;
		margin-bottom: 0.5rem;
	}

	.error-kicker-row :global(.mpc-hero-kicker) {
		margin: 0;
	}

	.error-path {
		margin: 0;
		display: inline-block;
		padding: 0.16rem 0.54rem;
		border-radius: 1px;
		background: #181818;
		border: 1px solid #404048;
		color: #b8b4c8;
		font-family: var(--font-screen);
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.02em;
	}

	.error-deck {
		display: grid;
		gap: 1.1rem;
		padding: 1.25rem 1.35rem 1.3rem;
		margin-bottom: 1.5rem;
	}

	.error-search {
		display: grid;
		gap: 0.4rem;
	}

	.error-search-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
	}

	.deck-search-wrap {
		position: relative;
		display: flex;
		align-items: center;
		flex: 1 1 16rem;
		min-width: 0;
		/* ponytail: basis is width-only; column layout must not inherit 16rem as height */
		min-height: 0;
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

	.error-browse {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem 0.75rem;
	}

	.error-browse.has-divider {
		padding-top: 1.05rem;
		border-top: 1.5px solid rgb(27 28 32 / 0.28);
	}

	.error-browse-label {
		flex: 0 0 auto;
	}

	.error-browse-btns {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	@media (max-width: 480px) {
		.error-search-row {
			flex-direction: column;
			align-items: stretch;
		}

		.deck-search-wrap {
			flex: 0 0 auto;
			width: 100%;
		}

		.error-search-row :global(.hw-action-btn) {
			width: 100%;
		}

		.error-browse {
			flex-direction: column;
			align-items: stretch;
			gap: 0.5rem;
		}

		.error-browse-btns {
			display: grid;
			grid-template-columns: 1fr 1fr;
		}

		.error-browse-btns :global(a) {
			justify-content: center;
			text-align: center;
		}
	}
</style>
