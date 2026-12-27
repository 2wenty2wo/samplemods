<script>
	import { padSweepOnView } from '#lib/padSweep.js';
	import rapperMascot from '#lib/mascots/rapper.svg?raw';
	import { withBase, basePath } from '#lib/site-paths.js';
	import SeoHead from '#lib/SeoHead.svelte';
	import CategoryChip from '#lib/components/CategoryChip.svelte';
	import EntryCard from '#lib/components/EntryCard.svelte';
	import mods from '#lib/data.json';
	import { hearts } from '#lib/hearts.svelte.js';
	import { absoluteUrl, defaultShareImage } from '#lib/seo.js';
	import {
		sectionGlow,
		sectionSingular,
		sortEntries,
		initials
	} from '#lib/categories.js';
	import { assetUrl } from '#lib/media.js';
	import { formatCatalogDate } from '#lib/format-date.js';

	let { data } = $props();
	const scene = $derived(data.scene);

	/** @param {string | null | undefined} value */
	function shortDate(value) {
		if (!value) return 'not recorded';
		return formatCatalogDate(value, { month: 'short', day: 'numeric', year: undefined }) || value;
	}

	/** @param {string | null | undefined} value */
	function fullDate(value) {
		if (!value) return 'not recorded';
		return formatCatalogDate(value) || value;
	}

	const asOfLabel = $derived(fullDate(scene.as_of));

	// —— 1. Honest zero-baseline Catalog Growth SVG geometry ——
	const growthChart = $derived.by(() => {
		/** @type {Array<{ date: string, cumulative_entries: number }> | null} */
		const pts = scene.catalog_growth;
		if (!Array.isArray(pts) || pts.length < 2) return null;
		const W = 500;
		const H = 185;
		const pL = 36;
		const pR = 16;
		const pT = 18;
		const pB = 28;
		const uW = W - pL - pR;
		const uH = H - pT - pB;
		const maxVal = Math.max(...pts.map((p) => p.cumulative_entries), 1);
		const maxY = Math.ceil(maxVal / 20) * 20;
		const coords = pts.map((pt, i) => ({
			x: pL + (i / (pts.length - 1)) * uW,
			y: pT + uH - (pt.cumulative_entries / maxY) * uH,
			...pt
		}));
		const linePath = coords
			.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
			.join(' ');
		const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(pT + uH).toFixed(1)} L${coords[0].x.toFixed(1)},${(pT + uH).toFixed(1)} Z`;
		const stepY = maxY <= 160 ? 50 : Math.ceil(maxY / 3 / 10) * 10;
		const ticks = [0];
		for (let v = stepY; v < maxY; v += stepY) ticks.push(v);
		ticks.push(maxY);
		const gridY = ticks.map((v) => ({
			val: v,
			y: pT + uH - (v / maxY) * uH
		}));
		const first = coords[0];
		const mid = coords[Math.floor(coords.length / 2)];
		const last = coords[coords.length - 1];
		const pct =
			first.cumulative_entries > 0
				? Math.round(((last.cumulative_entries - first.cumulative_entries) / first.cumulative_entries) * 100)
				: null;
		return { W, H, pL, pR, uW, linePath, areaPath, gridY, first, mid, last, pct };
	});

	// —— 2. Honest zero-baseline Weekly Releases Bar Chart ——
	const weeklyChart = $derived.by(() => {
		/** @type {Array<{ week_start: string, release_count: number, partial: boolean }>} */
		const weeks = scene.releases_per_week_since_tracking ?? [];
		if (!weeks.length) return null;
		const W = 500;
		const H = 185;
		const pL = 36;
		const pR = 16;
		const pT = 18;
		const pB = 28;
		const uW = W - pL - pR;
		const uH = H - pT - pB;
		const maxVal = Math.max(...weeks.map((w) => w.release_count), 1);
		const maxW = Math.ceil(maxVal / 20) * 20;
		const step = uW / weeks.length;
		const bw = Math.min(72, Math.max(24, step * 0.62));
		const bars = weeks.map((w, i) => {
			const cx = pL + step * i + step / 2;
			const bh = (w.release_count / maxW) * uH;
			const y = pT + uH - bh;
			return {
				...w,
				cx,
				x: cx - bw / 2,
				y,
				bw,
				bh,
				label: shortDate(w.week_start)
			};
		});
		const stepY = maxW <= 180 ? 50 : Math.ceil(maxW / 3 / 10) * 10;
		const ticks = [];
		for (let v = 0; v <= maxW; v += stepY) ticks.push(v);
		const gridY = ticks.map((v) => ({
			val: v,
			y: pT + uH - (v / maxW) * uH
		}));
		const partialWeek = bars.find((b) => b.partial) ?? null;
		return { W, H, pL, pR, bars, gridY, partialWeek };
	});

	// —— 3. Section & Firmware Breakdown ——
	const maxSectionEntries = $derived(
		Math.max(...(scene.section_totals ?? []).map((s) => s.entries), 1)
	);

	/** @type {Record<string, { label: string, color: string }>} */
	const fwMeta = {
		'1.3': { label: '1.3 only', color: 'var(--mpc-screen-amber)' },
		'1.4': { label: '1.4 only', color: 'var(--mpc-btn-green)' },
		'1.3+1.4': { label: 'Both 1.3 & 1.4', color: '#18E2C4' },
		unspecified: { label: 'Unspecified', color: '#7a7d87' }
	};

	const fwLine13 = $derived(
		scene.firmware_split?.line_totals?.find((x) => x.firmware === '1.3')?.entries ?? 0
	);
	const fwLine14 = $derived(
		scene.firmware_split?.line_totals?.find((x) => x.firmware === '1.4')?.entries ?? 0
	);
	const fwBoth = $derived(
		scene.firmware_split?.exclusive?.find((x) => x.key === '1.3+1.4')?.entries ?? 0
	);

	const topHubs = $derived((scene.top_hubs_by_incoming_links ?? []).slice(0, 6));
	const mostLoved = $derived(
		hearts.available
			? sortEntries(mods.filter((mod) => hearts.rankCounts[mod.id] > 0), 'loved', hearts.rankCounts).slice(0, 6)
			: []
	);
	/** @type {Record<string, boolean>} */
	let pixelatedUrls = $state({});

	/** @param {Event} event @param {string | null} src */
	function onScreenImageLoad(event, src) {
		const img = /** @type {HTMLImageElement} */ (event.currentTarget);
		if (src && img.naturalWidth > 0 && img.naturalWidth <= 400) pixelatedUrls[src] = true;
	}
	const activeMakers = $derived((scene.most_active_makers_by_releases ?? []).slice(0, 6));
	const nonGithubRecords = $derived(scene.non_github?.records ?? []);

	/** @param {string | null | undefined} src */
	function thumbUrl(src) {
		return src ? assetUrl(src.replace(/^\/+/, '')) : null;
	}
</script>

<SeoHead
	title="State of the scene · Sample Mods"
	description="Measured overview of the Akai MPC Sample modding scene: {scene.totals.entries} catalog projects, {scene.totals.makers} makers, and {scene.totals.releases} tracked GitHub releases."
	url={absoluteUrl('/scene/', basePath())}
	image={defaultShareImage(basePath())}
/>

<section class="mpc-hero-band" aria-label="State of the scene overview">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href={withBase('/')}>← Catalog</a>
		</div>
		<div class="mpc-hero-screen scene-screen">
			<div class="scene-rays" aria-hidden="true"></div>
			<div class="scene-mascot-slot" aria-hidden="true">
				<div class="scene-mascot-img mascot" style="aspect-ratio: 1122 / 1270" {@attach padSweepOnView}>{@html rapperMascot}</div>
			</div>
			<div class="mpc-hero-top">
				<div>
					<p class="mpc-hero-kicker"><span class="scene-kicker-name">MPC SAMPLE SCENE ·</span> AS OF {asOfLabel.toUpperCase()}</p>
					<h1 class="mpc-hero-title">State of the MPC Sample Scene</h1>
					<p class="mpc-hero-lead">What the MPC Sample community has built.</p>
				</div>
			</div>

			<p class="scene-stats" aria-label="Scene highlights">
				<span class="scene-stat" style="--accent: var(--mpc-btn-orange)">
					<strong class="scene-stat-num">{scene.totals.entries}</strong>
					<span class="scene-stat-word">projects</span>
				</span>
				<span class="scene-stat-sep" aria-hidden="true">/</span>
				<span class="scene-stat" style="--accent: var(--mpc-btn-blue-light)">
					<strong class="scene-stat-num">{scene.totals.releases}</strong>
					<span class="scene-stat-word">releases</span>
				</span>
				<span class="scene-stat-sep" aria-hidden="true">/</span>
				<a class="scene-stat scene-stat-link" href={withBase('/makers/')} style="--accent: var(--mpc-btn-orange)">
					<strong class="scene-stat-num">{scene.totals.makers}</strong>
					<span class="scene-stat-word">makers →</span>
				</a>
			</p>
		</div>
	</div>
</section>

<div class="wrap scene-body">
	<div class="scene-grid">
		<section class="scene-panel mpc-panel" aria-labelledby="growth-heading">
			<div class="scene-panel-head">
				<h2 id="growth-heading" class="scene-panel-title">Catalog Growth</h2>
				<p class="scene-panel-sub">Daily count · zero baseline</p>
			</div>
			{#if growthChart}
				<div class="scene-chart-box mpc-lcd">
					<svg
						viewBox="0 0 {growthChart.W} {growthChart.H}"
						width="100%"
						height="185"
						role="img"
						aria-label="Catalog growth from {growthChart.first.cumulative_entries} projects on {shortDate(growthChart.first.date)} to {growthChart.last.cumulative_entries} projects on {shortDate(growthChart.last.date)}"
					>
						{#each growthChart.gridY as tick (tick.val)}
							<line
								x1={growthChart.pL}
								y1={tick.y.toFixed(1)}
								x2={growthChart.W - growthChart.pR}
								y2={tick.y.toFixed(1)}
								stroke="#1f2430"
								stroke-width="1"
							/>
							<text
								x={growthChart.pL - 6}
								y={(tick.y + 4).toFixed(1)}
								text-anchor="end"
								fill="#8b92a3"
								font-size="10"
								class="chart-mono">{tick.val}</text
							>
						{/each}
						<path d={growthChart.areaPath} fill="rgba(248, 184, 0, 0.14)" />
						<path
							d={growthChart.linePath}
							fill="none"
							stroke="#f8b800"
							stroke-width="2.5"
							stroke-linejoin="round"
						/>
						<circle
							cx={growthChart.first.x.toFixed(1)}
							cy={growthChart.first.y.toFixed(1)}
							r="4"
							fill="#f8b800"
						/>
						<text
							x={(growthChart.first.x + 8).toFixed(1)}
							y={(growthChart.first.y - 10).toFixed(1)}
							fill="#f8b800"
							font-size="11"
							font-weight="700"
							class="chart-mono">{growthChart.first.cumulative_entries}</text
						>
						<circle
							cx={growthChart.last.x.toFixed(1)}
							cy={growthChart.last.y.toFixed(1)}
							r="4.5"
							fill="#ff8a1e"
						/>
						<text
							x={(growthChart.last.x - 4).toFixed(1)}
							y={(growthChart.last.y - 8).toFixed(1)}
							text-anchor="end"
							fill="#ff8a1e"
							font-size="12"
							font-weight="700"
							class="chart-mono">{growthChart.last.cumulative_entries}</text
						>
						<text
							x={growthChart.pL}
							y={growthChart.H - 6}
							fill="#8b92a3"
							font-size="10"
							class="chart-mono">{shortDate(growthChart.first.date)}</text
						>
						<text
							x={(growthChart.pL + growthChart.uW / 2).toFixed(1)}
							y={growthChart.H - 6}
							text-anchor="middle"
							fill="#8b92a3"
							font-size="10"
							class="chart-mono">{shortDate(growthChart.mid.date)}</text
						>
						<text
							x={growthChart.W - growthChart.pR}
							y={growthChart.H - 6}
							text-anchor="end"
							fill="#8b92a3"
							font-size="10"
							class="chart-mono">{shortDate(growthChart.last.date)}</text
						>
					</svg>
				</div>
			{:else}
				<p class="empty-note">Daily catalog growth history is unavailable here.</p>
			{/if}
		</section>

		<section class="scene-panel mpc-panel" aria-labelledby="weekly-heading">
			<div class="scene-panel-head">
				<h2 id="weekly-heading" class="scene-panel-title">Releases per Week</h2>
				<p class="scene-panel-sub">
					{#if weeklyChart?.partialWeek}
						*{weeklyChart.partialWeek.label} week in progress · zero baseline
					{:else}
						GitHub tags · zero baseline
					{/if}
				</p>
			</div>
			{#if weeklyChart}
				<div class="scene-chart-box mpc-lcd">
					<svg
						viewBox="0 0 {weeklyChart.W} {weeklyChart.H}"
						width="100%"
						height="185"
						role="img"
						aria-label="Weekly tracked GitHub releases since tracking began"
					>
						{#each weeklyChart.gridY as tick (tick.val)}
							<line
								x1={weeklyChart.pL}
								y1={tick.y.toFixed(1)}
								x2={weeklyChart.W - weeklyChart.pR}
								y2={tick.y.toFixed(1)}
								stroke="#1f2430"
								stroke-width="1"
							/>
							<text
								x={weeklyChart.pL - 6}
								y={(tick.y + 4).toFixed(1)}
								text-anchor="end"
								fill="#8b92a3"
								font-size="10"
								class="chart-mono">{tick.val}</text
							>
						{/each}
						{#each weeklyChart.bars as bar (bar.week_start)}
							<rect
								x={bar.x.toFixed(1)}
								y={bar.y.toFixed(1)}
								width={bar.bw.toFixed(1)}
								height={bar.bh.toFixed(1)}
								rx="3"
								fill={bar.partial ? 'rgba(56, 182, 232, 0.35)' : '#38b6e8'}
								stroke={bar.partial ? '#38b6e8' : 'none'}
								stroke-dasharray={bar.partial ? '4 3' : undefined}
								stroke-width={bar.partial ? 1.5 : 0}
							/>
							<text
								x={bar.cx.toFixed(1)}
								y={(bar.y - 6).toFixed(1)}
								text-anchor="middle"
								fill="#f8f8f8"
								font-size="12"
								font-weight="700"
								class="chart-mono">{bar.release_count}{bar.partial ? '*' : ''}</text
							>
							<text
								x={bar.cx.toFixed(1)}
								y={weeklyChart.H - 6}
								text-anchor="middle"
								fill="#8b92a3"
								font-size="10"
								class="chart-mono">{bar.label}</text
							>
						{/each}
					</svg>
				</div>
			{:else}
				<p class="empty-note">Weekly release history is unavailable here.</p>
			{/if}
		</section>
	</div>

	<div class="scene-grid">
		<section class="scene-panel mpc-panel" aria-labelledby="sections-heading">
			<div class="scene-panel-head">
				<h2 id="sections-heading" class="scene-panel-title">Projects by Section</h2>
				<p class="scene-panel-sub">
					{scene.totals.entries} total across {scene.section_totals.length} sections
				</p>
			</div>
			<div class="hbar-list">
				{#each scene.section_totals as item (item.section)}
					<a class="hbar-row" href={withBase(`/?section=${sectionSingular(item.section)}`)}>
						<span class="hbar-label">{item.label}</span>
						<span class="hbar-track" aria-hidden="true">
							<span
								class="hbar-fill"
								style="width: {((item.entries / maxSectionEntries) * 100).toFixed(1)}%; background: {sectionGlow(item.section)};"
							></span>
						</span>
						<span class="hbar-val">{item.entries}</span>
					</a>
				{/each}
			</div>
		</section>

		<section class="scene-panel mpc-panel" aria-labelledby="firmware-heading">
			<div class="scene-panel-head">
				<h2 id="firmware-heading" class="scene-panel-title">Recorded firmware support</h2>
				<p class="scene-panel-sub">Maker and launcher reports, not test pass rates</p>
			</div>
			<div class="fw-stack" role="img" aria-label="Share of projects by recorded firmware support">
				{#each scene.firmware_split.exclusive as item (item.key)}
					{const meta = $derived(fwMeta[item.key] ?? { label: item.key, color: '#7a7d87' })}
					<div
						style="width: {((item.entries / scene.totals.entries) * 100).toFixed(2)}%; background: {meta.color};"
						title="{meta.label}: {item.entries}"
					></div>
				{/each}
			</div>
			<div class="fw-legend">
				{#each scene.firmware_split.exclusive as item (item.key)}
					{const meta = $derived(fwMeta[item.key] ?? { label: item.key, color: '#7a7d87' })}
					<div class="fw-leg-item">
						<span class="fw-leg-label">
							<i class="fw-swatch" style="background: {meta.color};"></i>
							<span>{meta.label}</span>
						</span>
						<strong class="fw-leg-val">{item.entries}</strong>
					</div>
				{/each}
			</div>
			<p class="panel-foot">
				<strong>{fwLine13}</strong> projects listed for 1.3 · <strong>{fwLine14}</strong>
				listed for 1.4 ({fwBoth} listed for both).
				<a href={withBase('/boots/')}>See launcher compatibility →</a>
			</p>
		</section>
	</div>

	<div class="scene-grid">
		<section class="scene-panel mpc-panel" aria-labelledby="hubs-heading">
			<div class="scene-panel-head">
				<h2 id="hubs-heading" class="scene-panel-title">Most-linked projects</h2>
				<p class="scene-panel-sub">
					Links from other projects ({scene.totals.entry_relationships} total)
				</p>
			</div>
			<ul class="rank-list mpc-tray mpc-tray-list">
				{#each topHubs as hub (hub.id)}
					{const src = $derived(thumbUrl(hub.screenshot))}
					<li>
						<a class="rank-row" href={withBase(hub.path)}>
							<div class="rank-left">
								{#if src}
									<img class="rank-thumb" {src} alt="" width="36" height="27" loading="lazy" />
								{:else}
									<span class="rank-thumb rank-init" aria-hidden="true"
										>{initials(hub.name)}</span
									>
								{/if}
								<strong class="rank-name">{hub.name}</strong>
								<CategoryChip section={hub.section} class="rank-chip" />
							</div>
							<span class="screen-badge date rank-badge amber-badge"
								>{hub.incoming_links} {hub.incoming_links === 1 ? 'link' : 'links'}</span
							>
						</a>
					</li>
				{/each}
			</ul>
			<p class="panel-foot">
				Launcher boot support across 25 targets is mapped in
				<a href={withBase('/boots/')}>What boots what →</a>
			</p>
		</section>

		<section class="scene-panel mpc-panel" aria-labelledby="makers-heading">
			<div class="scene-panel-head">
				<h2 id="makers-heading" class="scene-panel-title">Most Active Makers</h2>
				<p class="scene-panel-sub">Canonical tracked GitHub releases</p>
			</div>
			<ul class="rank-list mpc-tray mpc-tray-list">
				{#each activeMakers as maker (maker.id)}
					<li>
						<a class="rank-row" href={withBase(`/maker/${maker.id}/`)}>
							<div class="rank-left">
								{#if maker.avatar}
									<img
										class="rank-avatar"
										src={maker.avatar}
										alt=""
										width="28"
										height="28"
										loading="lazy"
									/>
								{:else}
									<span class="rank-avatar rank-init" aria-hidden="true"
										>{initials(maker.name)}</span
									>
								{/if}
								<div class="rank-maker-copy">
									<strong class="rank-name">{maker.name}</strong>
									<span class="rank-sub"
										>{maker.entry_count} {maker.entry_count === 1 ? 'project' : 'projects'}</span
									>
								</div>
							</div>
							<span class="screen-badge date rank-badge"
								>{maker.github_release_count}
								{maker.github_release_count === 1 ? 'release' : 'releases'}</span
							>
						</a>
					</li>
				{/each}
			</ul>
			<p class="panel-foot">
				<a href={withBase('/makers/')}>Browse all {scene.totals.makers} makers →</a>
			</p>
		</section>
	</div>

	{#if mostLoved.length}
		<section class="scene-panel mpc-panel" aria-labelledby="loved-heading">
			<div class="scene-panel-head">
				<h2 id="loved-heading" class="scene-panel-title">Most loved</h2>
			</div>
			<ol class="loved-grid">
				{#each mostLoved as mod (mod.id)}
					<li><EntryCard {mod} {pixelatedUrls} {onScreenImageLoad} /></li>
				{/each}
			</ol>
		</section>
	{/if}

	<section class="scene-panel mpc-panel footnote-panel" aria-labelledby="footnote-heading">
		<div class="scene-panel-head">
			<h2 id="footnote-heading" class="scene-panel-title">Non-GitHub Projects &amp; Data Notes</h2>
			<p class="scene-panel-sub">
				{scene.non_github.entries} projects without a GitHub repository
			</p>
		</div>

		<p class="footnote-lead">
			Charts and maker rankings above use canonical tracked GitHub releases ({scene.totals.releases}
			tags across {scene.totals.repositories} repositories). Separately,
			<strong>{scene.non_github.entries}</strong> catalog projects do not have a GitHub repository:
			<strong>{scene.non_github.with_manual_released_date}</strong> carry a manual release date,
			<strong>{scene.non_github.with_watch}</strong> are watched externally ({scene.non_github.with_cached_feed}
			cached feed), and <strong>{scene.non_github.known_releases}</strong> releases are recorded ({scene.non_github.undated_releases}
			undated). Any unrecorded count or date is shown as <em>not recorded</em>, never guessed.
		</p>

		{#if nonGithubRecords.length}
			<details class="ng-details mpc-tray">
				<summary class="ng-summary">
					Show all {nonGithubRecords.length} non-GitHub projects
				</summary>
				<ul class="ng-list mpc-tray-list">
					{#each nonGithubRecords as rec (rec.id)}
						<li class="ng-row">
							<div class="ng-left">
								<a class="ng-name" href={withBase(rec.path)}>{rec.name}</a>
								<CategoryChip section={rec.section} class="rank-chip" />
							</div>
							<div class="ng-meta">
								<span>
									Releases:
									<strong>{rec.release_count !== null ? rec.release_count : 'not recorded'}</strong>
								</span>
								<span>
									Latest:
									<strong>{rec.latest_release_at ? fullDate(rec.latest_release_at) : rec.released ? fullDate(rec.released) : 'not recorded'}</strong>
								</span>
								{#if rec.version}
									<span class="screen-badge date ng-ver">{rec.version}</span>
								{/if}
							</div>
						</li>
					{/each}
				</ul>
			</details>
		{/if}

		{#if scene.caveats?.length}
			<ul class="caveat-list">
				{#each scene.caveats as caveat}
					<li>{caveat}</li>
				{/each}
			</ul>
		{/if}
	</section>
</div>

<style>
	.scene-screen {
		display: grid;
		gap: 1.05rem;
		position: relative;
		padding-right: 365px;
	}

	/* Same hero style as about/submit: hand breaks out of the top, body runs under the box bottom. */
	.scene-screen > :not(.scene-rays, .scene-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.scene-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 175px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.scene-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 10px;
		top: -42px;
		bottom: 0;
		width: 360px;
		overflow: hidden;
		pointer-events: none;
	}

	.scene-mascot-img {
		position: absolute;
		right: 14px;
		top: 0;
		height: 368px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	@media (max-width: 900px) {
		/* Narrow: keep the stats full width; the mascot sits beside the intro text only. */
		.scene-screen {
			padding-right: 1rem;
		}

		.scene-screen .mpc-hero-top {
			padding-right: 130px;
			min-height: 140px;
			align-items: center;
		}

		.scene-rays {
			background-image: repeating-conic-gradient(
				from 0deg at calc(100% - 72px) calc(1rem + 70px),
				#000 0deg 9deg,
				#17191f 9deg 18deg
			);
		}

		.scene-mascot-slot {
			right: 12px;
			top: 1rem;
			bottom: auto;
			height: 140px;
			width: 120px;
			overflow: visible;
		}

		.scene-mascot-img {
			right: 0;
			top: 50%;
			transform: translateY(-50%);
			height: auto;
			width: 120px;
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.scene-stats {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.45rem 0.85rem;
		line-height: 1.1;
	}

	.scene-stat {
		display: inline-flex;
		align-items: baseline;
		gap: 0.35rem;
		color: inherit;
		text-decoration: none;
	}

	.scene-stat-link:hover .scene-stat-word,
	.scene-stat-link:focus-visible .scene-stat-word {
		color: var(--mpc-screen-white);
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.scene-stat-num {
		font-family: var(--font-screen);
		font-size: 2.05rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
		color: var(--accent);
	}

	.scene-stat-word {
		font-family: var(--font-sans);
		font-size: 0.88rem;
		font-weight: 600;
		color: #d6dce8;
	}

	.scene-stat-sep {
		color: #4b5263;
		font-family: var(--font-screen);
		font-size: 1.15rem;
		user-select: none;
	}

	/* —— Main Dashboard Panels (Hybrid MPC Chassis) —— */
	.scene-body {
		display: grid;
		gap: 1.35rem;
	}

	.scene-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.35rem;
	}

	.loved-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.loved-grid li {
		display: flex;
		min-width: 0;
	}

	.scene-panel {
		padding: 1.15rem 1.25rem;
		display: grid;
		gap: 0.85rem;
		align-content: start;
		min-width: 0;
	}

	.scene-panel-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.4rem 0.75rem;
		flex-wrap: wrap;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid rgb(27 28 32 / 0.14);
	}

	.scene-panel-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.02rem;
		color: var(--mpc-pad-text);
	}

	.scene-panel-sub {
		margin: 0;
		font-family: var(--font-screen);
		font-size: 0.72rem;
		color: var(--mpc-silkscreen-muted);
	}

	.scene-chart-box {
		padding: 0.85rem 0.9rem 0.7rem;
	}

	.scene-chart-box svg {
		display: block;
		height: auto;
	}

	.chart-mono {
		font-family: var(--font-screen);
	}

	.empty-note {
		margin: 0;
		font-size: 0.84rem;
		color: var(--mpc-silkscreen-muted);
	}

	/* —— Horizontal Section Bars —— */
	.hbar-list {
		display: grid;
		gap: 0.42rem;
	}

	.hbar-row {
		display: grid;
		grid-template-columns: 92px 1fr 34px;
		align-items: center;
		gap: 0.6rem;
		font-size: 0.82rem;
		text-decoration: none;
		color: inherit;
		padding: 0.1rem 0;
	}

	.hbar-row:hover .hbar-label {
		text-decoration: underline;
	}

	.hbar-label {
		font-weight: 700;
		color: var(--mpc-pad-text);
	}

	.hbar-track {
		display: block;
		height: 14px;
		background: var(--mpc-body-light);
		border: 1px solid rgb(27 28 32 / 0.14);
		border-radius: 3px;
		overflow: hidden;
	}

	.hbar-fill {
		display: block;
		height: 100%;
		border-radius: 3px;
	}

	.hbar-val {
		font-family: var(--font-screen);
		font-size: 0.76rem;
		font-weight: 700;
		text-align: right;
		font-variant-numeric: tabular-nums;
		color: var(--mpc-pad-text);
	}

	/* —— Firmware Split —— */
	.fw-stack {
		display: flex;
		height: 26px;
		border-radius: 4px;
		overflow: hidden;
		border: 1.5px solid #282b34;
	}

	.fw-legend {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.45rem 0.75rem;
		font-size: 0.78rem;
	}

	.fw-leg-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
		padding: 0.32rem 0.52rem;
		background: var(--mpc-body-light);
		border-radius: 4px;
		border: 1px solid rgb(27 28 32 / 0.14);
	}

	.fw-leg-label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.fw-swatch {
		width: 9px;
		height: 9px;
		border-radius: 2px;
		display: inline-block;
		flex-shrink: 0;
	}

	.fw-leg-val {
		font-family: var(--font-screen);
		font-variant-numeric: tabular-nums;
	}

	.panel-foot {
		margin: 0;
		font-size: 0.78rem;
		color: var(--mpc-silkscreen-muted);
	}

	/* —— Ranked Lists (Hubs & Active Makers, Hairline Divided via .mpc-tray) —— */
	.rank-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		padding: 0.46rem 0.65rem;
		text-decoration: none;
		color: inherit;
		min-width: 0;
	}

	.rank-row:hover {
		background: var(--mpc-chip-hover-bg);
		text-decoration: none;
	}

	.rank-row:hover .rank-name {
		text-decoration: underline;
	}

	.rank-left {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		min-width: 0;
		flex: 1;
	}

	.rank-thumb {
		width: 36px;
		height: 27px;
		aspect-ratio: 4 / 3;
		border-radius: 3px;
		border: 1.5px solid var(--mpc-bezel-black);
		background: var(--mpc-screen-bg);
		object-fit: contain;
		flex-shrink: 0;
	}

	.rank-avatar {
		width: 28px;
		height: 28px;
		border-radius: 4px;
		border: 1px solid #282b34;
		background: #14161c;
		object-fit: cover;
		flex-shrink: 0;
	}

	.rank-init {
		display: grid;
		place-items: center;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.64rem;
		color: var(--mpc-screen-amber);
	}

	.rank-maker-copy {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.1rem 0.4rem;
		min-width: 0;
	}

	.rank-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.86rem;
		color: var(--mpc-pad-text);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.rank-sub {
		font-size: 0.74rem;
		color: var(--mpc-silkscreen-muted);
		white-space: nowrap;
	}

	.rank-left :global(.rank-chip),
	.ng-left :global(.rank-chip) {
		font-size: 0.6rem;
		padding: 0.04rem 0.28rem;
		border-bottom-width: 2px;
		line-height: 1.15;
		flex-shrink: 0;
	}

	.rank-badge {
		white-space: nowrap;
		flex-shrink: 0;
		font-size: 0.68rem;
		padding: 0.14rem 0.44rem;
	}

	.amber-badge {
		color: var(--mpc-screen-amber);
	}

	/* —— Non-GitHub Footnote & Caveats —— */
	.footnote-lead {
		margin: 0;
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--mpc-silkscreen);
	}

	.ng-summary {
		padding: 0.55rem 0.75rem;
		font-family: var(--font-sans);
		font-size: 0.78rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--mpc-pad-text);
		cursor: pointer;
	}

	.ng-list {
		border-top: 1px solid rgb(27 28 32 / 0.14);
	}

	.ng-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.35rem 0.85rem;
		padding: 0.48rem 0.75rem;
		font-size: 0.8rem;
	}

	.ng-left {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		min-width: 0;
	}

	.ng-name {
		font-family: var(--font-display);
		font-weight: 800;
		color: var(--mpc-pad-text);
		text-decoration: none;
	}

	.ng-name:hover {
		text-decoration: underline;
	}

	.ng-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 0.75rem;
		font-size: 0.75rem;
		color: var(--mpc-silkscreen-muted);
	}

	.ng-meta strong {
		font-family: var(--font-screen);
		color: var(--mpc-pad-text);
		font-weight: 600;
	}

	.ng-ver {
		font-size: 0.64rem;
		padding: 0.06rem 0.32rem;
	}

	.caveat-list {
		margin: 0;
		padding-left: 1.15rem;
		display: grid;
		gap: 0.3rem;
		font-size: 0.78rem;
		line-height: 1.45;
		color: var(--mpc-silkscreen-muted);
	}

	@media (max-width: 900px) {
		.loved-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.scene-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.loved-grid {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}

		/* Phones: date only, so the kicker stays on one line. */
		.scene-kicker-name {
			display: none;
		}

		.scene-screen .mpc-hero-kicker {
			white-space: nowrap;
		}

		.scene-stats {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 0.65rem;
		}

		.scene-stat {
			display: grid;
			gap: 0.12rem;
		}

		.scene-stat-sep {
			display: none;
		}

		.scene-stat-num {
			font-size: 1.7rem;
		}

		.scene-panel {
			padding: 0.95rem 1rem;
		}

		.hbar-row {
			grid-template-columns: 82px 1fr 30px;
		}
	}
</style>
