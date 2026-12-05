<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { SITE_NAME } from '$lib/site.js';
	import { SECTIONS, sectionLabel, sectionSingular } from '$lib/categories.js';
	import catalogMeta from '$lib/catalog-meta.json';
	import LogoMark from '$lib/LogoMark.svelte';
	import GithubLogo from '$lib/GithubLogo.svelte';
	import StarIcon from '$lib/StarIcon.svelte';
	import WarningIcon from '$lib/WarningIcon.svelte';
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
	import '$lib/font-fallbacks.css';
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
		const target = `${base}${path}`.replace(/\/+$/, '') || '/';
		return current === target ? 'page' : undefined;
	}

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

<svelte:head>
	{#each fontPreloads as href}
		<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" {href} />
	{/each}
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Sample Mods: latest releases"
		href="{base}/releases.xml"
	/>
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<header class="site-topbar">
	<div class="site-topbar-inner">
		<a class="brand-lockup" href="{base}/" aria-current={navCurrent('/')}>
			<LogoMark class="brand-mark" />
			<span class="wordmark">{SITE_NAME}</span>
		</a>

		<nav class="site-nav" aria-label="Primary">
			<a class="nav-link" href="{base}/releases/" aria-current={navCurrent('/releases')}>Releases</a>
			<a class="nav-link" href="{base}/scene/" aria-current={navCurrent('/scene')}>Scene</a>
			<a class="nav-link" href="{base}/submit/" aria-current={navCurrent('/submit')}>Submit</a>
			<a class="nav-link" href="{base}/about/" aria-current={navCurrent('/about')}>About</a>
			<a
				class="nav-github"
				href="https://github.com/2wenty2wo/samplemods"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
				title="GitHub"
			>
				<GithubLogo />
			</a>
		</nav>
	</div>
</header>

<aside class="site-notice" aria-label="Firmware notice" data-nosnippet>
	<div class="site-notice-inner">
		<WarningIcon />
		<strong class="site-notice-lead">Firmware 1.4.x.x breaks many current mods and apps.</strong>
		<span>Stay on 1.3.0.12 until the ones you use are updated.</span>
		<a class="site-notice-link" href="{base}/?fw=1-4">See what works on 1.4 →</a>
	</div>
</aside>

<main id="main-content" class="site-main" tabindex="-1">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="footer-top">
		<div class="site-footer-inner">
			<div class="footer-row-main">
				<div class="footer-brand">
					<LogoMark class="footer-mark" />
					<p class="wordmark footer-wordmark">{SITE_NAME}</p>
				</div>

				<nav class="footer-nav" aria-label="Footer">
					<a href="{base}/">All projects</a>
					<a href="{base}/releases/">Releases</a>
					<a href="{base}/makers/">Makers</a>
					<a href="{base}/boots/">Launchers</a>
					<a href="{base}/scene/">Scene</a>
					<a href="{base}/submit/">Submit</a>
					<a href="{base}/about/">About</a>
				</nav>

				<div class="footer-actions">
					<a
						class="hw-action-btn orange"
						href="https://github.com/2wenty2wo/samplemods"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span><StarIcon />Star on GitHub{repoStars ? ` · ${repoStars}` : ''}</span>
					</a>
					<a
						class="hw-action-btn blue"
						href="https://github.com/2wenty2wo/samplemods/blob/main/CONTRIBUTING.md"
						target="_blank"
						rel="noopener noreferrer"
					>
						Contribute on GitHub
					</a>
				</div>
			</div>

			<div class="footer-sections">
				<span class="footer-sections-label">Browse sections</span>
				{#each SECTIONS as sec (sec)}
					<a href="{base}/?section={sectionSingular(sec)}"
						>{sec === 'dev' ? 'Dev' : sectionLabel(sec)}</a
					>
				{/each}
			</div>
		</div>
	</div>

	<div class="footer-bottom">
		<div class="site-footer-inner footer-bottom-inner">
			<p class="footer-disclaimer">
				An independent, community-maintained index of mods, apps, games, tools and
				guides for the Akai MPC Sample. Not affiliated with or endorsed by Akai Professional /
				inMusic Brands. Installing mods or firmware is at your
				<a href="{base}/about/">own risk</a>.
			</p>
			<div class="footer-data-links">
				<a href="{base}/releases.xml">RSS feed</a>
				<a href="{base}/catalog.json">Public JSON</a>
				<a
					href="https://github.com/2wenty2wo/samplemods"
					target="_blank"
					rel="noopener noreferrer"
				>
					GitHub
				</a>
			</div>
		</div>
	</div>
</footer>
