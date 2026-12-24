<script>
	import { withBase, basePath } from '#lib/site-paths.js';
	import { page } from '$app/state';
	import { SITE_NAME } from '#lib/site.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage, entryShareImage } from '#lib/seo.js';
	import {
		sectionGlow,
		githubEditEntryUrl,
		githubChangeEntryIssueUrl,
		githubBootReportIssueUrl,
		bootReportEligible,
		installLabel,
		runsOnLabel,
		audienceLabel,
		hostnameOf,
		priceBadge
	} from '#lib/categories.js';
	import { isBootLauncher } from '#lib/boots-matrix.js';
	import { assetUrl } from '#lib/media.js';
	import DetailHero from '#lib/components/DetailHero.svelte';
	import EntryQuickFacts from '#lib/components/EntryQuickFacts.svelte';
	import RelatedEntries from '#lib/components/RelatedEntries.svelte';
	import ScreenshotGallery from '#lib/components/ScreenshotGallery.svelte';
	import VideoGallery from '#lib/components/VideoGallery.svelte';
	import AboutReadme from '#lib/components/AboutReadme.svelte';
	import PluginControls from '#lib/components/PluginControls.svelte';
	import ReleasesList from '#lib/components/ReleasesList.svelte';
	import Comments from '#lib/components/Comments.svelte';
	import ProjectSuggestions from '#lib/components/ProjectSuggestions.svelte';
	import EntryLightbox from '#lib/components/EntryLightbox.svelte';
	import { formatCatalogDate } from '#lib/format-date.js';

	let { data } = $props();
	/** @type {Partial<NonNullable<typeof data.mod>>} */
	const mod = $derived(data.mod ?? {});
	const byId = $derived(Object.fromEntries((data.mods ?? []).map((m) => [m.id, m])));
	const logoSrc = $derived(assetUrl(mod.logo));
	const shots = $derived((mod.screenshots ?? []).map((p) => assetUrl(p)).filter((src) => src !== null));
	const videos = $derived(mod.videos ?? []);
	const install = $derived(installLabel(mod.install));
	const glow = $derived(sectionGlow(mod.section ?? ''));
	const priceChip = $derived(priceBadge(mod.price));
	const siteHost = $derived(hostnameOf(mod.website));
	const shareImage = $derived(
		data.redirectTo ? defaultShareImage(basePath()) : entryShareImage(mod, basePath())
	);
	const detailTitle = $derived(`${mod.name} · ${SITE_NAME}`);
	const detailUrl = $derived(
		absoluteUrl(data.redirectTo ?? data.canonicalPath, basePath())
	);
	const editOnGithubUrl = $derived(
		mod.id && mod.section ? githubEditEntryUrl({ id: mod.id, section: mod.section }) : '#'
	);
	const reportProblemUrl = $derived(githubChangeEntryIssueUrl(detailUrl));
	const bootReportUrl = $derived(
		bootReportEligible(mod) ? githubBootReportIssueUrl(detailUrl, '', '', mod.name) : ''
	);

	const runsOnText = $derived(
		(mod.runs_on ?? []).map((r) => runsOnLabel(r)).filter(Boolean).join(', ')
	);
	const audienceText = $derived(
		(mod.audience ?? []).map((a) => audienceLabel(a)).filter(Boolean).join(', ')
	);
	const releases = $derived((mod.releases ?? []).slice(0, 3));
	const latestRelease = $derived(releases[0] ?? mod.latest_release ?? null);
	const latestReleaseUrl = $derived(
		mod.repo_unavailable || mod.status === 'removed'
			? null
			: (releases[0]?.html_url ??
					mod.latest_release?.html_url ??
					(mod.repo && mod.latest_release?.tag
						? `https://github.com/${mod.repo}/releases/tag/${mod.latest_release.tag}`
						: null))
	);
	const updatedDate = $derived(formatUpdated(mod.last_commit_at ?? mod.pushed_at));
	const readmeFold = $derived(splitReadmeHtml(mod.readme_html));
	const isLongReadme = $derived(readmeFold.tail.length > 0);
	const readmeHeadHtml = $derived(readmeFold.head);
	const readmeTailHtml = $derived(readmeFold.tail);
	// Skip entries already shown via Requires / Required by / Based on / OSes built on it.
	const outgoingCompatibleIds = $derived(
		(mod.compatible ?? []).filter(
			(id) => !(mod.required_by ?? []).includes(id) && !(mod.derived ?? []).includes(id)
		)
	);
	// Entries that list this one as compatible (launchers + companions).
	const reverseCompatibleIds = $derived(
		(mod.launchers ?? []).filter(
			(id) => !(mod.requires ?? []).includes(id) && !(mod.based_on ?? []).includes(id)
		)
	);
	// "Boots from": reverse-compatible boot menus only.
	const launcherIds = $derived(
		reverseCompatibleIds.filter((id) => isBootLauncher(byId[id]))
	);
	// "Works with": outgoing links plus non-launcher reverse companions (e.g. HS-DSB Remote).
	const compatibleIds = $derived(
		[
			...outgoingCompatibleIds,
			...reverseCompatibleIds.filter((id) => !isBootLauncher(byId[id]))
		].filter((id, index, all) => all.indexOf(id) === index)
	);

	let readmeExpanded = $state(false);

	// Reset transient UI state when navigating between entries
	$effect(() => {
		mod.id;
		readmeExpanded = false;
		if (lightbox?.open) lightbox.close();
		lightboxItems = [];
		lightboxIndex = 0;
	});

	const heroMedia = $derived.by(() => {
		if (shots.length) return { kind: 'shot', src: shots[0] };
		if (logoSrc) return { kind: 'logo', src: logoSrc };
		return { kind: 'splash', src: null };
	});
	// The hero already shows the first screenshot; don't repeat it in the gallery.
	const galleryShots = $derived(heroMedia.kind === 'shot' ? shots.slice(1) : shots);

	/** Track image URLs whose naturalWidth <= 400 so 320×240 captures render pixelated */
	let pixelatedUrls = $state(/** @type {Record<string, boolean>} */ ({}));

	/** @type {HTMLDialogElement | undefined} */
	let lightbox = $state();
	/** @type {Array<{ kind: 'image', src: string, alt: string } | { kind: 'video', id: string, title: string }>} */
	let lightboxItems = $state([]);
	let lightboxIndex = $state(0);
	/** @type {HTMLElement | null} */
	let lightboxTrigger = null;

	$effect(() => {
		if (data.redirectTo && typeof window !== 'undefined') {
			window.location.replace(withBase(data.redirectTo));
		}
	});

	/** @param {string | number | null | undefined} value */
	function formatUpdated(value) {
		return formatCatalogDate(value);
	}

	/** @param {Event} e @param {string | null} src */
	function onScreenImageLoad(e, src) {
		if (!src) return;
		const img = /** @type {HTMLImageElement} */ (e.currentTarget);
		if (img.naturalWidth > 0 && img.naturalWidth <= 400) {
			pixelatedUrls[src] = true;
		}
	}

	/** @param {string} src @param {string} alt @param {HTMLElement | null} [trigger] */
	function openLightbox(src, alt, trigger = null) {
		lightboxTrigger =
			trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
		const shotIndex = shots.indexOf(src);
		if (shotIndex !== -1) {
			lightboxItems = shots.map((shotSrc, i) => ({
				kind: 'image',
				src: shotSrc,
				alt: i === 0 ? `${mod.name} preview` : `${mod.name} screenshot ${i}`
			}));
			lightboxIndex = shotIndex;
		} else {
			lightboxItems = [{ kind: 'image', src, alt }];
			lightboxIndex = 0;
		}
		lightbox?.showModal();
	}

	/** @param {{ id: string, title: string }} video @param {HTMLElement | null} [trigger] */
	function openVideoLightbox(video, trigger = null) {
		lightboxTrigger =
			trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
		const videoIndex = videos.findIndex((v) => v.id === video.id);
		lightboxItems = videos.map((v) => ({ kind: 'video', id: v.id, title: v.title }));
		lightboxIndex = videoIndex >= 0 ? videoIndex : 0;
		lightbox?.showModal();
	}

	function closeLightbox() {
		if (lightboxItems[lightboxIndex]?.kind === 'video') {
			lightboxItems = [];
			lightboxIndex = 0;
		}
		lightbox?.close();
	}

	function onLightboxClose() {
		const target = lightboxTrigger;
		lightboxTrigger = null;
		if (target?.isConnected) target.focus();
	}

	/**
	 * Split sanitized README HTML at a top-level block boundary so below-the-fold
	 * content can live inside a `hidden="until-found"` disclosure container.
	 * @param {string | null | undefined} html
	 */
	function splitReadmeHtml(html) {
		const raw = (html ?? '').trim();
		if (raw.length <= 1600) return { head: raw, tail: '' };
		const tokenRe = /<(\/?)([a-z0-9]+)(?:\s[^>]*)?>/gi;
		const voidTags = new Set([
			'area',
			'base',
			'br',
			'col',
			'embed',
			'hr',
			'img',
			'input',
			'link',
			'meta',
			'param',
			'source',
			'track',
			'wbr'
		]);
		let depth = 0;
		let textCount = 0;
		let blockCount = 0;
		let lastIdx = 0;
		let splitIdx = -1;
		let m;
		while ((m = tokenRe.exec(raw)) !== null) {
			textCount += raw.slice(lastIdx, m.index).replace(/\s+/g, ' ').length;
			const isClose = m[1] === '/';
			const tag = m[2].toLowerCase();
			const isSelfClose = voidTags.has(tag) || m[0].endsWith('/>');
			if (tag === 'img') textCount += 160;
			if (!isSelfClose) {
				if (isClose) depth = Math.max(0, depth - 1);
				else depth++;
			}
			lastIdx = tokenRe.lastIndex;
			if (depth === 0) {
				blockCount++;
				if ((textCount >= 620 || blockCount >= 6) && !/^h[1-6]$/.test(tag)) {
					splitIdx = lastIdx;
					break;
				}
			}
		}
		if (splitIdx === -1 || splitIdx >= raw.length) {
			return { head: raw, tail: '' };
		}
		const head = raw.slice(0, splitIdx).trim();
		const tail = raw.slice(splitIdx).trim();
		if (tail.replace(/<[^>]*>/g, '').trim().length < 200) {
			return { head: raw, tail: '' };
		}
		return { head, tail };
	}
</script>

<SeoHead
	title={data.redirectTo ? `Redirecting · ${SITE_NAME}` : detailTitle}
	description={data.redirectTo ? `This project moved to ${data.redirectTo}.` : mod.description ?? ''}
	url={detailUrl}
	image={shareImage}
	type={data.redirectTo ? 'website' : 'article'}
	noindex={!!data.redirectTo}
	refreshTo={data.redirectTo ? withBase(data.redirectTo) : null}
/>

{#if data.redirectTo}
	<div class="wrap redirect-stub">
		<div class="pad-card redirect-card" style="--pad-glow: {glow}">
			<p class="silk-label">PROJECT MOVED</p>
			<h1 class="redirect-title">Redirecting {data.id}…</h1>
			<p class="redirect-copy">
				This project now lives at
				<a href={withBase(data.redirectTo)}><code>{withBase(data.redirectTo)}</code></a>.
			</p>
		</div>
	</div>
{:else}
	<article class="detail" style="--pad-glow: {glow}">
		<DetailHero
			{mod}
			{install}
			{priceChip}
			{heroMedia}
			{pixelatedUrls}
			{latestRelease}
			{latestReleaseUrl}
			{siteHost}
			releasesLength={releases.length}
			{onScreenImageLoad}
			{openLightbox}
		/>

		<div class="wrap detail-grid">
			<!-- DOM: main before side so Tab reaches content first; CSS grid keeps side on the right / below main on small screens -->
			<div class="detail-main-col">
				{#if mod.section === 'knob-fx'}
					<PluginControls controls={mod.plugin_controls} />
				{/if}
				<AboutReadme
					{mod}
					{isLongReadme}
					{readmeHeadHtml}
					{readmeTailHtml}
					{siteHost}
					bind:readmeExpanded
				/>
				<ReleasesList {mod} {releases} {formatUpdated} />
			</div>

			<aside class="detail-side-col" aria-label="Quick facts, media and related projects">
				<EntryQuickFacts
					{mod}
					{byId}
					{runsOnText}
					{install}
					{audienceText}
					{latestRelease}
					{latestReleaseUrl}
					{updatedDate}
					{formatUpdated}
					{editOnGithubUrl}
					{reportProblemUrl}
				/>
				<ScreenshotGallery
					{mod}
					{galleryShots}
					{pixelatedUrls}
					{onScreenImageLoad}
					{openLightbox}
				/>
				<VideoGallery resetKey={mod.id} {videos} {openVideoLightbox} />
				<RelatedEntries {mod} {byId} {compatibleIds} {launcherIds} {bootReportUrl} compatRows={mod.compat_rows} compatMeta={data.compatMeta} />
			</aside>

			<Comments
				pathname={page.url.pathname}
				repo={mod.repo && !mod.repo_unavailable && mod.status !== 'removed' ? mod.repo : null}
			/>
		</div>
		{#if data.mod && data.suggestions}
			<ProjectSuggestions mod={data.mod} suggestions={data.suggestions} />
		{/if}
	</article>

	<EntryLightbox
		bind:lightbox
		bind:items={lightboxItems}
		bind:index={lightboxIndex}
		{pixelatedUrls}
		{closeLightbox}
		{onLightboxClose}
	/>
{/if}

<style>
.redirect-stub {
		padding-top: 2.5rem;
	}

.redirect-card {
		max-width: 540px;
		margin-inline: auto;
		padding: 1.5rem;
	}

.redirect-title {
		margin: 0.25rem 0;
		font-family: var(--font-display);
		font-size: 1.4rem;
		font-weight: 800;
	}

.redirect-copy {
		margin: 0;
	}

/* Two-column layout: Main (72ch prose + gallery + releases) & Right Hardware Readout Sidebar */

.detail-grid {
		display: grid;
		grid-template-columns: minmax(0, 74ch) minmax(300px, 1fr);
		grid-template-rows: auto 1fr;
		gap: 2.25rem;
		align-items: start;
	}

.detail-main-col {
		grid-column: 1;
		grid-row: 1;
		display: grid;
		gap: 2.15rem;
		min-width: 0;
	}

.detail-side-col {
		grid-column: 2;
		grid-row: 1 / span 2;
		display: grid;
		gap: 1.65rem;
		min-width: 0;
	}

.detail-grid > :global(.comments-panel) {
		grid-column: 1;
		grid-row: 2;
		width: 100%;
	}

@media (max-width: 960px) {
.detail-grid {
			grid-template-columns: 1fr;
			grid-template-rows: auto;
			gap: 1.65rem;
		}

.detail-main-col,
.detail-side-col {
			display: contents;
		}

.detail-grid :global(.quick-facts-section) {
			order: 1;
		}

.detail-grid :global(.media-section) {
			order: 2;
		}

.detail-grid :global(.video-section) {
			order: 3;
		}

.detail-grid :global(#controls),
.detail-grid :global(#about) {
			order: 4;
		}

.detail-grid :global(#releases) {
			order: 5;
		}

.detail-grid :global(.related-stack) {
			order: 6;
		}

.detail-grid > :global(.comments-panel) {
			grid-column: auto;
			grid-row: auto;
			order: 7;
		}
	}
</style>
