<script>
	import { withBase } from '#lib/site-paths.js';
	import { page } from '$app/state';
	import { CONTACT_EMAIL, SITE_NAME } from '#lib/site.js';
	import { CATALOG_GITHUB_REPO, SECTIONS, sectionLabel, sectionSingular } from '#lib/categories.js';
	import catalogMeta from '#lib/catalog-meta.json';
	import LogoMark from '#lib/LogoMark.svelte';
	import { padSweep } from '#lib/padSweep.js';
	import { onMount } from 'svelte';
	import CircleHalfIcon from '#lib/CircleHalfIcon.svelte';
	import MoonIcon from '#lib/MoonIcon.svelte';
	import SunIcon from '#lib/SunIcon.svelte';
	import GithubLogo from '#lib/GithubLogo.svelte';
	import StarIcon from '#lib/StarIcon.svelte';
	import { hearts, initHearts } from '#lib/hearts.svelte.js';
	import interLatin400 from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
	import interLatin600 from '@fontsource/inter/files/inter-latin-600-normal.woff2?url';
	import interLatin700 from '@fontsource/inter/files/inter-latin-700-normal.woff2?url';
	import michromaLatin400 from '@fontsource/michroma/files/michroma-latin-400-normal.woff2?url';
	import archivoLatinWdth from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url';
	import archivoLatinWdthItalic from '@fontsource-variable/archivo/files/archivo-latin-wdth-italic.woff2?url';
	import jetbrainsLatinWght from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url';
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/600.css';
	import '@fontsource/inter/700.css';
	import '@fontsource/michroma/latin-400.css';
	import '@fontsource-variable/archivo/wdth.css';
	import '@fontsource-variable/archivo/wdth-italic.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import '#lib/font-fallbacks.css';
	import '../app.css';

	let { children } = $props();

	const fontPreloads = [
		interLatin400,
		interLatin600,
		interLatin700,
		michromaLatin400,
		archivoLatinWdth,
		archivoLatinWdthItalic,
		jetbrainsLatinWght
	];

	/** @param {string} path */
	function navCurrent(path) {
		const current = page.url.pathname.replace(/\/+$/, '') || '/';
		const target = withBase(path).replace(/\/+$/, '') || '/';
		return current === target ? 'page' : undefined;
	}

	const navLinks = [
		['/', 'Catalog'],
		['/releases/', 'Releases'],
		['/makers/', 'Makers'],
		['/boots/', 'Launchers'],
		['/scene/', 'Scene'],
		['/submit/', 'Submit'],
		['/about/', 'About']
	];

	let menuOpen = $state(false);
	const modes = [
		{ name: 'Auto', media: '(prefers-color-scheme: dark)', icon: CircleHalfIcon },
		{ name: 'Light', media: 'not all', icon: SunIcon },
		{ name: 'Dark', media: 'all', icon: MoonIcon }
	];
	let index = $state(0);
	const mode = $derived(modes[index]);
	const next = $derived((index + 1) % modes.length);
	const themeTitle = $derived(`Theme: ${mode.name}${index === 0 ? ' (follows device)' : ''}`);
	let ready = $state(false);

	onMount(() => {
		initHearts();
		const sheet = document.querySelector('link#dark-theme');
		if (!(sheet instanceof HTMLLinkElement)) return;
		index = Math.max(0, modes.findIndex(item => item.media === sheet.media));
		ready = true;
	});

	function toggleTheme() {
		const sheet = document.querySelector('link#dark-theme');
		if (!(sheet instanceof HTMLLinkElement)) return;
		index = next;
		sheet.media = mode.media;
		try {
			if (mode.name === 'Auto') localStorage.removeItem('samplemods-theme');
			else localStorage.setItem('samplemods-theme', mode.name.toLowerCase());
		} catch { /* Keep the choice for this page even without storage. */ }
	}

	// Close the phone menu after every navigation.
	$effect(() => {
		page.url.pathname;
		menuOpen = false;
	});

	/** @param {number} n */
	function formatCompactStars(n) {
		if (n >= 1000) {
			return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
		}
		return String(n);
	}

	const repoStars =
		typeof catalogMeta?.stars === 'number' && catalogMeta.stars > 0
			? formatCompactStars(catalogMeta.stars)
			: null;
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<svelte:head>
	{#each fontPreloads as href}
		<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" {href} />
	{/each}
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Sample Mods: latest releases"
		href={withBase('/releases.xml')}
	/>
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<header class="site-topbar">
	<div class="site-topbar-inner">
		<a class="brand-lockup" href={withBase('/')} aria-current={navCurrent('/')} {@attach padSweep}>
			<LogoMark class="brand-mark" />
			<span class="wordmark">{SITE_NAME}</span>
		</a>

		<nav class="site-nav" aria-label="Primary">
			<ul id="primary-menu" class={['nav-links', { open: menuOpen }]}>
				{#each navLinks as [path, label] (path)}
					<li><a class="nav-link" href={withBase(path)} aria-current={navCurrent(path)}>{label}</a></li>
				{/each}
			</ul>
			<button
				class="nav-theme"
				type="button"
				aria-label="{themeTitle}. Switch to {modes[next].name}"
				title={themeTitle}
				data-theme={mode.name}
				disabled={!ready}
				onclick={toggleTheme}
			>
				<mode.icon />
			</button>
			<a
				class="nav-github"
				href="https://github.com/{CATALOG_GITHUB_REPO}"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
				title="GitHub"
			>
				<GithubLogo />
			</a>
			<button
				class="nav-toggle"
				type="button"
				aria-expanded={menuOpen}
				aria-controls="primary-menu"
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span class="nav-toggle-bars" aria-hidden="true"></span>
				<span class="visually-hidden">{menuOpen ? 'Close menu' : 'Menu'}</span>
			</button>
		</nav>
	</div>
</header>

<main id="main-content" class="site-main" tabindex="-1">
	{@render children()}
	<p class="visually-hidden" role="status" aria-live="polite">{hearts.statusMessage}</p>
</main>

<footer class="site-footer">
	<div class="footer-top">
		<div class="site-footer-inner">
			<div class="footer-row-main">
				<div class="footer-brand" {@attach padSweep}>
					<LogoMark class="footer-mark" />
					<p class="wordmark footer-wordmark">{SITE_NAME}</p>
				</div>

				<div class="footer-actions">
					<a
						class="hw-action-btn orange"
						href="https://github.com/{CATALOG_GITHUB_REPO}"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span><StarIcon />Star on GitHub{repoStars ? ` · ${repoStars}` : ''}</span>
					</a>
					<a
						class="hw-action-btn blue"
						href="https://github.com/{CATALOG_GITHUB_REPO}/blob/main/CONTRIBUTING.md"
						target="_blank"
						rel="noopener noreferrer"
					>
						Contribute on GitHub
					</a>
				</div>
			</div>

			<nav class="footer-nav" aria-labelledby="footer-explore">
				<span class="footer-sections-label" id="footer-explore">Explore</span>
				<a href={withBase('/')}>Catalog</a>
				<a href={withBase('/releases/')}>Releases</a>
				<a href={withBase('/makers/')}>Makers</a>
				<a href={withBase('/boots/')}>Launchers</a>
				<a href={withBase('/scene/')}>Scene</a>
				<a href={withBase('/submit/')}>Submit</a>
			</nav>

			<nav class="footer-sections" aria-labelledby="footer-browse">
				<span class="footer-sections-label" id="footer-browse">Browse sections</span>
				{#each SECTIONS as sec (sec)}
					<a href={withBase(`/?section=${sectionSingular(sec)}`)}
						>{sec === 'dev' ? 'Dev' : sectionLabel(sec)}</a
					>
				{/each}
			</nav>
		</div>
	</div>

	<div class="footer-bottom">
		<div class="site-footer-inner footer-bottom-inner">
			<nav class="footer-info" aria-label="Site information">
				<a href={withBase('/about/')}>About</a>
				<a href={withBase('/privacy/')}>Privacy</a>
				<a href={withBase('/licence/')}>Licence</a>
			</nav>
			<nav class="footer-data-links" aria-label="Contact and resources">
				<a href="mailto:{CONTACT_EMAIL}">Contact</a>
				<a href={withBase('/releases.xml')}>RSS feed</a>
				<a href={withBase('/catalog.json')}>Public JSON</a>
			</nav>
			<p class="footer-disclaimer">
				An independent, community-maintained index of mods, apps, games, tools and
				guides for the Akai MPC Sample. Not affiliated with or endorsed by Akai Professional /
				inMusic Brands. Installing mods or firmware is at your
				<a href={withBase('/about/')}>own risk</a>.
			</p>
		</div>
	</div>
</footer>
