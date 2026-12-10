<script>
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import { base } from '$app/paths';
	import { SITE_NAME } from '$lib/site.js';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import { githubChangeEntryIssueUrl } from '$lib/categories.js';

	let { data } = $props();
	const counts = $derived(data.counts);

	const title = `About · ${SITE_NAME}`;
	const description = `About ${SITE_NAME}: an unofficial community index of mods, apps, games, and tools — mostly open source on GitHub, with some independent or paid releases.`;
	const changeEntryIssueUrl = githubChangeEntryIssueUrl();
</script>

<SeoHead
	{title}
	{description}
	url={absoluteUrl('/about/', base)}
	image={defaultShareImage(base)}
/>

<section class="mpc-hero-band" aria-label="About this project">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← Catalog</a>
		</div>
		<div class="mpc-hero-screen about-screen">
			<div class="about-rays" aria-hidden="true"></div>
			<div class="about-mascot-slot" aria-hidden="true">
				<img class="about-mascot-img" src="{base}/mascots/about.svg" alt="" width="1182" height="1205" />
			</div>
			<p class="mpc-hero-kicker">ABOUT THIS PROJECT</p>
			<h1 class="mpc-hero-title">About {SITE_NAME}</h1>
			<p class="mpc-hero-lead">
				A community catalog of custom firmware mods, apps, plugins, Knob FX, games, tools and guides
				for the Akai MPC Sample.
			</p>
		</div>
	</div>
</section>

<div class="wrap info-grid">
	<article class="info-card mpc-panel">
		<h2>How the catalog works</h2>
		<p class="stat-inline">
			{counts.projects} projects · {counts.makers} makers · {counts.sections} sections · refreshed
			every 6 hours
		</p>
		<p>
			Maintained in YAML files under <code>data/&lt;section&gt;/&lt;id&gt;/</code>, fed by community
			submissions plus automatic discovery. Most listings are open source on GitHub (stars, README
			and releases power the detail page); independent or paid releases link to the maker’s site
			instead.
		</p>
		<p>
			Versions, dates and links are refreshed automatically every 6 hours but may be out of date —
			check the original source before installing anything. READMEs, screenshots and logos belong to
			their makers.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>For makers — edits &amp; takedowns</h2>
		<p>
			Made one of these projects? Want your listing, description or images changed or removed? Use
			<strong>Edit on GitHub</strong> at the bottom of your project page (opens a pull request),
			check your <a href="{base}/makers/">maker page</a>, or
			<a href={changeEntryIssueUrl} target="_blank" rel="noopener noreferrer">open an issue</a>
			and we’ll apply it.
		</p>
		<div class="info-actions">
			<a class="hw-action-btn orange" href="{base}/submit/">Submit or edit a project</a>
			<a
				class="hw-action-btn grey"
				href={changeEntryIssueUrl}
				target="_blank"
				rel="noopener noreferrer"
			>
				<span>Issue form&nbsp;<ExternalIcon /></span>
			</a>
			<a class="hw-action-btn grey" href="{base}/makers/">Browse makers</a>
		</div>
	</article>

	<article class="info-card mpc-panel">
		<h2>Public data</h2>
		<p>
			Building an installer or companion tool? Use the static JSON catalog or the release RSS feed.
		</p>
		<div class="info-actions">
			<a class="hw-action-btn blue" href="{base}/catalog.json">View /catalog.json</a>
			<a class="hw-action-btn grey" href="{base}/releases.xml">RSS feed</a>
		</div>
	</article>

	<article class="info-card mpc-panel">
		<h2>Independent &amp; at your own risk</h2>
		<ul class="legal-list">
			<li>
				<strong>Independent archive:</strong> {SITE_NAME} is an independent community archive. It is
				not affiliated with, sponsored by, or endorsed by Akai Professional, inMusic Brands, or any
				maker listed here.
			</li>
			<li>
				<strong>Not a recommendation:</strong> We don’t make, test, host or support the mods, apps,
				games and tools in the catalog. Links go to sites run by others, and we’re not responsible
				for their content.
			</li>
			<li>
				<strong>Install at your own risk:</strong> Installing mods or custom firmware can void your
				warranty, erase your projects or stop your MPC Sample working. {SITE_NAME} accepts no
				liability for any loss or damage.
			</li>
			<li>
				<strong>Trademarks:</strong> Akai, Akai Professional and MPC are trademarks of inMusic
				Brands, Inc. Other names belong to their owners and are used only to describe compatibility.
			</li>
		</ul>
	</article>
</div>

<style>
	/* Same hero style as submit/releases: hand breaks out of the top, body runs under the box bottom. */
	.about-screen {
		position: relative;
		padding-right: 320px;
	}

	.about-screen > :not(.about-rays, .about-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.about-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 160px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.about-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 10px;
		top: -34px;
		bottom: 0;
		width: 310px;
		overflow: hidden;
		pointer-events: none;
	}

	.about-mascot-img {
		position: absolute;
		right: 14px;
		top: 0;
		height: 294px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	@media (max-width: 720px) {
		.about-screen {
			padding-right: 122px;
		}

		.about-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 62px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		/* Phones: the box gets taller, so sit him inside it, vertically centred. */
		.about-mascot-slot {
			right: 8px;
			top: 0;
			width: 107px;
			overflow: visible;
		}

		.about-mascot-img {
			right: 0;
			top: 50%;
			transform: translateY(-50%);
			height: auto;
			width: 107px;
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.info-grid {
		display: grid;
		gap: 1.25rem;
	}

	.info-card {
		padding: 1.25rem 1.35rem;
		display: grid;
		gap: 0.75rem;
	}

	.info-card h2 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.15rem;
		color: var(--mpc-pad-text);
	}

	.info-card p {
		margin: 0;
		color: #25272e;
		line-height: 1.55;
		max-width: 74ch;
	}

	.info-card a:not(.hw-action-btn) {
		color: var(--mpc-silkscreen);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.info-card a:not(.hw-action-btn):hover {
		color: #000;
		text-decoration: none;
	}

	.info-card .stat-inline {
		font-family: var(--font-mono);
		font-size: 0.78rem;
		font-weight: 700;
		color: var(--mpc-silkscreen);
		background: var(--mpc-body-light);
		border: 1px solid rgb(27 28 32 / 0.16);
		border-radius: 5px;
		padding: 0.45rem 0.75rem;
		width: fit-content;
	}

	.info-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
		padding-top: 0.2rem;
	}

	.legal-list {
		margin: 0;
		padding-left: 1.15rem;
		display: grid;
		gap: 0.5rem;
		color: #25272e;
		line-height: 1.5;
		font-size: 0.92rem;
		max-width: 76ch;
	}

	@media (max-width: 720px) {
		.info-card {
			padding: 1rem 1.05rem;
		}
	}
</style>
