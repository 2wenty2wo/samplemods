<script>
	import { base } from '$app/paths';
	import { CATALOG_GITHUB_REPO } from '$lib/categories.js';
	import { SITE_NAME } from '$lib/site.js';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';

	const description = `What your browser shares when you browse ${SITE_NAME}, watch videos or join a discussion.`;
</script>

<SeoHead
	title={`Privacy · ${SITE_NAME}`}
	{description}
	url={absoluteUrl('/privacy/', base)}
	image={defaultShareImage(base)}
/>

<section class="mpc-hero-band" aria-label="Privacy">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← Catalog</a>
		</div>
		<div class="mpc-hero-screen">
			<p class="mpc-hero-kicker">{SITE_NAME}</p>
			<h1 class="mpc-hero-title">Privacy</h1>
			<p class="mpc-hero-lead">{description}</p>
		</div>
	</div>
</section>

<div class="wrap info-grid">
	<article class="info-card mpc-panel">
		<h2>Browsing and searching</h2>
		<p>
			You can browse without an account. {SITE_NAME} doesn’t run visitor analytics.
			<a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">GitHub Pages</a>
			hosts the site and logs your IP address for security, even when you’re signed out.
		</p>
		<p>
			Catalog searches run in your browser. Your search appears in the page address after
			<code>?q=</code>, so it can show up in your browser history and in links you share.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Images and videos</h2>
		<p>
			Your browser can load images directly from GitHub, YouTube and other sites. Those sites
			receive your IP address and browser details. This can happen before you press play,
			when a video thumbnail or an image in a project’s README loads.
		</p>
		<p>
			Opening a video loads the YouTube player from youtube-nocookie.com.
			See <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Comments</h2>
		<p>
			Project pages and the Launchers page load Giscus automatically to show comments from
			GitHub Discussions. Even if you never post, Giscus can receive the page address,
			including query parameters such as <code>?ref=example</code>.
		</p>
		<p>
			If you sign in with GitHub to comment, Giscus saves an encrypted token in your browser’s
			local storage to keep you signed in. See the
			<a href="https://github.com/giscus/giscus/blob/main/PRIVACY-POLICY.md">Giscus privacy policy</a>.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Public posts and submissions</h2>
		<p>
			Comments, issues and pull requests are public on GitHub. Anyone can see your username
			and what you post, including project suggestions and boot reports. See
			<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Links, downloads and cookies</h2>
		<p>
			When you follow a project link or download a file, the destination site receives your
			request and applies its own privacy policy. Other sites and embedded services may use
			cookies or browser storage. You can block cookies or clear site data in your browser
			settings, but this may sign you out.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Questions about privacy</h2>
		<p>
			For general questions, use
			<a href="https://github.com/{CATALOG_GITHUB_REPO}/discussions/categories/general">GitHub Discussions</a>.
			This is a public forum. Don’t share private information there.
		</p>
	</article>
</div>

<style>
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

	.info-card a {
		color: var(--mpc-silkscreen);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.info-card a:hover {
		color: #000;
		text-decoration: none;
	}

	@media (max-width: 720px) {
		.info-card {
			padding: 1rem 1.05rem;
		}
	}
</style>
