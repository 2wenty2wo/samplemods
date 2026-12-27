<script>
	import { withBase, basePath } from '#lib/site-paths.js';
	import { CATALOG_GITHUB_REPO, githubChangeEntryIssueUrl } from '#lib/categories.js';
	import { formatCatalogDate } from '#lib/format-date.js';
	import { CONTACT_EMAIL, SITE_NAME } from '#lib/site.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';

	const updated = '2026-12-28';
	const description = `What ${SITE_NAME} publishes, what your browser shares and how to request a change.`;
</script>

<SeoHead
	title={`Privacy · ${SITE_NAME}`}
	{description}
	url={absoluteUrl('/privacy/', basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="Privacy">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/')}>← Catalog</a>
		</div>
		<div class="mpc-hero-screen">
			<p class="mpc-hero-kicker">{SITE_NAME}</p>
			<h1 class="mpc-hero-title">Privacy</h1>
			<p class="mpc-hero-lead">Last updated: <time datetime={updated}>{formatCatalogDate(updated, { month: 'long' })}</time></p>
		</div>
	</div>
</section>

<div class="wrap info-grid">
	<article class="info-card mpc-panel">
		<h2>Privacy at a glance</h2>
		<p>
			{SITE_NAME} is an independent community catalog for the Akai MPC Sample. You can browse
			without an account. We don’t run visitor analytics or show targeted ads. Your browser
			can still contact other sites to load images and comments, even if you don’t click anything.
		</p>
		<p><a href="#requests">Contact us privately, raise a privacy concern or change a listing</a>.</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>What we publish about makers</h2>
		<p>
			We use public project websites, GitHub repositories and community submissions to describe
			projects and credit their creators. Listings and <a href={withBase('/makers/')}>maker profiles</a>
			can include names, usernames, profile images, links, screenshots and release notes.
		</p>
		<p>
			Anyone can download the <a href={withBase('/catalog.json')}>catalog data</a>, including maker names.
			We refresh some details automatically, so a change at the source may also appear here.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Browsing and searching</h2>
		<p>
			<a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">GitHub Pages</a>
			hosts the site and logs your IP address for security, even when you’re signed out.
		</p>
		<p>
			Catalog searches run in your browser. Search terms can appear in your history and in
			links you share. To share a link without your search, clear the search box before copying it.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Hearts</h2>
		<p>
			Hearting a project needs no account. When a page shows hearts, your browser gets one
			cookie from hearts.samplemods.com. It holds a random ID, lasts a year from your last
			visit and is used only for hearts.
		</p>
		<p>
			Our hearts server in Australia saves a scrambled copy of that ID with each project you
			heart, so it can show which ones you hearted and stop repeat hearts. It doesn’t store your
			IP address with your hearts. To limit abuse it counts requests from each IP address, keeps
			only a scrambled copy of the address and deletes those counts within a day. Like any
			website, the server’s host may log your IP address for security.
		</p>
		<p>
			Clearing cookies for hearts.samplemods.com makes the site forget which projects you
			hearted. Your hearts still count.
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
			including details after the question mark, such as <code>?ref=example</code>.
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
			Auto follows your device’s appearance. If you choose Light or Dark, your browser saves
			that choice in local storage when available. Use the theme button next to GitHub to
			return to Auto and remove the saved preference.
		</p>
		<p>
			When you follow a project link or download a file, the destination site receives your
			request and applies its own privacy policy. Other sites and embedded services may use
			cookies or browser storage. You can block cookies or clear site data in your browser
			settings, but this may sign you out.
		</p>
	</article>

	<article class="info-card mpc-panel">
		<h2>Where information goes and how long it stays</h2>
		<p>
			GitHub, Google and other providers may process or store information outside your country.
			Their privacy policies explain how they handle that information.
		</p>
		<p>
			Listings and contributions have no automatic expiry date. Removing a listing from the
			current catalog doesn’t erase earlier versions in the public repository history,
			GitHub discussions or copies others have saved. External services set their own
			retention periods for logs and account information.
		</p>
	</article>

	<article id="requests" class="info-card mpc-panel">
		<h2>Privacy requests and complaints</h2>
		<p>
			Email <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a> to contact a maintainer privately.
			You can ask what information we hold about you, request a correction or removal, or make
			a privacy complaint. You don’t need a GitHub account.
		</p>
		<p>
			Tell us what happened and what you’d like us to do. Include a page link if relevant.
			A maintainer will use your email address and message to review your request, ask for
			clarification if needed and reply with the outcome.
		</p>
		<h2>Public listing changes</h2>
		<p>
			Find your project in the <a href={withBase('/')}>catalog</a> to see what we publish about you.
			<strong>Our GitHub issues and discussions are public.</strong> Don’t share private information there.
		</p>
		<p>
			For a public listing or image, you can
			<a href={githubChangeEntryIssueUrl()}>request a correction or removal</a> on GitHub.
			Include the page link and describe what needs changing without repeating sensitive details.
		</p>
		<p>
			For general questions, use
			<a href="https://github.com/{CATALOG_GITHUB_REPO}/discussions/categories/general">GitHub Discussions</a>.
		</p>
		<p>When our privacy practices change, we’ll update this page and the date at the top.</p>
	</article>
</div>
