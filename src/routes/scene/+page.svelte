<script>
	import { base } from '$app/paths';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import {
		sectionGlow,
		sectionSingular,
		sectionSingularLabel,
		initials
	} from '$lib/categories.js';
	import { assetUrl } from '$lib/media.js';
	import { formatCatalogDate } from '$lib/format-date.js';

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
	const obsStartLabel = $derived(fullDate(scene.history?.observation_start));

	// —— 1. Honest zero-baseline Catalog Growth SVG geometry ——
	const growthChart = $derived.by(() => {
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
	const activeMakers = $derived((scene.most_active_makers_by_releases ?? []).slice(0, 6));
	const nonGithubRecords = $derived(scene.non_github?.records ?? []);

	/** @param {string | null | undefined} src */
	function thumbUrl(src) {
		return src ? assetUrl(src.replace(/^\/+/, '')) : null;
	}
</script>

<SeoHead
	title="State of the scene · Sample Mods"
	description="Measured overview of the Akai MPC Sample modding scene: {scene.totals.entries} catalog entries, {scene.totals.makers} makers, and {scene.totals.releases} tracked GitHub releases."
	url={absoluteUrl('/scene/', base)}
	image={defaultShareImage(base)}
/>

<section class="scene-hero" aria-label="State of the scene overview">
	<div class="scene-hero-inner">
		<div class="scene-screen">
			<div class="scene-head-row">
				<div>
					<p class="scene-kicker">MPC SAMPLE SCENE · AS OF {asOfLabel.toUpperCase()}</p>
					<h1 class="scene-h1">State of the MPC Sample Scene</h1>
					<p class="scene-lead">
						Measured directly from the Sample Mods catalog and {scene.history.snapshots} tracked
						GitHub snapshots since {obsStartLabel}.
					</p>
				</div>

				<nav class="scene-hub-links" aria-label="Explore related views">
					<a class="hub-pill" href="{base}/boots/">What boots what →</a>
					<a class="hub-pill" href="{base}/makers/">All {scene.totals.makers} makers →</a>
					<a class="hub-pill" href="{base}/releases/">Release feed →</a>
				</nav>
			</div>

			<dl class="scene-kpi-row" aria-label="Headline catalog metrics">
				<div class="scene-kpi">
					<dt class="scene-kpi-label">Catalog Entries</dt>
					<dd class="scene-kpi-val amber">{scene.totals.entries}</dd>
					<dd class="scene-kpi-sub">
						{#if growthChart}
							Up from {growthChart.first.cumulative_entries} on {shortDate(growthChart.first.date)}{growthChart.pct !== null ? ` (+${growthChart.pct}%)` : ''}
						{:else}
							Growth history not recorded
						{/if}
					</dd>
				</div>

				<div class="scene-kpi">
					<dt class="scene-kpi-label">Tracked Releases</dt>
					<dd class="scene-kpi-val cyan">{scene.totals.releases}</dd>
					<dd class="scene-kpi-sub">Deduplicated GitHub tags</dd>
				</div>

				<div class="scene-kpi">
					<dt class="scene-kpi-label">Makers</dt>
					<dd class="scene-kpi-val white">
						<a href="{base}/makers/">{scene.totals.makers}</a>
					</dd>
					<dd class="scene-kpi-sub">
						{scene.totals.repositories} repos · {scene.totals.entry_relationships} ecosystem links
					</dd>
				</div>

				<div class="scene-kpi">
					<dt class="scene-kpi-label">Media Captured</dt>
					<dd class="scene-kpi-val green">{scene.media.screenshot_files}</dd>
					<dd class="scene-kpi-sub">
						Screenshots across {scene.media.entries_with_screenshots} entries
					</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

<div class="wrap scene-body">
	<div class="scene-grid">
		<section class="scene-panel" aria-labelledby="growth-heading">
			<div class="scene-panel-head">
				<h2 id="growth-heading" class="scene-panel-title">
					{#if growthChart}
						Catalog Growth ({growthChart.first.cumulative_entries} → {growthChart.last.cumulative_entries})
					{:else}
						Catalog Growth
					{/if}
				</h2>
				<p class="scene-panel-sub">Daily count · zero baseline</p>
			</div>
			{#if growthChart}
				<div class="scene-chart-box">
					<svg
						viewBox="0 0 {growthChart.W} {growthChart.H}"
						width="100%"
						height="185"
						role="img"
						aria-label="Catalog growth from {growthChart.first.cumulative_entries} entries on {shortDate(growthChart.first.date)} to {growthChart.last.cumulative_entries} entries on {shortDate(growthChart.last.date)}"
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
				<p class="empty-note">Daily catalog growth is not recorded in this build.</p>
			{/if}
		</section>

		<section class="scene-panel" aria-labelledby="weekly-heading">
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
				<div class="scene-chart-box">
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
								class="chart-mono">{bar.label}{bar.partial ? ' (partial)' : ''}</text
							>
						{/each}
					</svg>
				</div>
			{:else}
				<p class="empty-note">Weekly release history is not recorded in this build.</p>
			{/if}
		</section>
	</div>

	<div class="scene-grid">
		<section class="scene-panel" aria-labelledby="sections-heading">
			<div class="scene-panel-head">
				<h2 id="sections-heading" class="scene-panel-title">Entries by Section</h2>
				<p class="scene-panel-sub">
					{scene.totals.entries} total across {scene.section_totals.length} sections
				</p>
			</div>
			<div class="hbar-list">
				{#each scene.section_totals as item (item.section)}
					<a class="hbar-row" href="{base}/?section={sectionSingular(item.section)}">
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

		<section class="scene-panel" aria-labelledby="firmware-heading">
			<div class="scene-panel-head">
				<h2 id="firmware-heading" class="scene-panel-title">Declared Firmware Split</h2>
				<p class="scene-panel-sub">Author declarations, not test pass rates</p>
			</div>
			<div class="fw-stack" role="img" aria-label="Proportional breakdown of declared firmware support">
				{#each scene.firmware_split.exclusive as item (item.key)}
					{@const meta = fwMeta[item.key] ?? { label: item.key, color: '#7a7d87' }}
					<div
						style="width: {((item.entries / scene.totals.entries) * 100).toFixed(2)}%; background: {meta.color};"
						title="{meta.label}: {item.entries}"
					></div>
				{/each}
			</div>
			<div class="fw-legend">
				{#each scene.firmware_split.exclusive as item (item.key)}
					{@const meta = fwMeta[item.key] ?? { label: item.key, color: '#7a7d87' }}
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
				<strong>{fwLine13}</strong> entries declare 1.3 support · <strong>{fwLine14}</strong>
				declare 1.4 support ({fwBoth} support both).
				<a href="{base}/boots/">See launcher compatibility →</a>
			</p>
		</section>
	</div>

	<div class="scene-grid">
		<section class="scene-panel" aria-labelledby="hubs-heading">
			<div class="scene-panel-head">
				<h2 id="hubs-heading" class="scene-panel-title">Top Ecosystem Hubs</h2>
				<p class="scene-panel-sub">
					Typed incoming links ({scene.totals.entry_relationships} total)
				</p>
			</div>
			<ul class="rank-list">
				{#each topHubs as hub (hub.id)}
					{@const src = thumbUrl(hub.screenshot)}
					<li>
						<a class="rank-row" href="{base}{hub.path}">
							<div class="rank-left">
								{#if src}
									<img class="rank-thumb" {src} alt="" width="34" height="26" loading="lazy" />
								{:else}
									<span class="rank-thumb rank-init" aria-hidden="true"
										>{initials(hub.name)}</span
									>
								{/if}
								<strong class="rank-name">{hub.name}</strong>
								<span
									class="chip chip-category rank-chip"
									style="--pad-glow: {sectionGlow(hub.section)}"
									>{sectionSingularLabel(hub.section)}</span
								>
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
				<a href="{base}/boots/">What boots what →</a>
			</p>
		</section>

		<section class="scene-panel" aria-labelledby="makers-heading">
			<div class="scene-panel-head">
				<h2 id="makers-heading" class="scene-panel-title">Most Active Makers</h2>
				<p class="scene-panel-sub">Canonical tracked GitHub releases</p>
			</div>
			<ul class="rank-list">
				{#each activeMakers as maker (maker.id)}
					<li>
						<a class="rank-row" href="{base}/maker/{maker.id}/">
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
										>{maker.entry_count} {maker.entry_count === 1 ? 'entry' : 'entries'}</span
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
				<a href="{base}/makers/">Browse all {scene.totals.makers} makers →</a>
			</p>
		</section>
	</div>

	<section class="scene-panel footnote-panel" aria-labelledby="footnote-heading">
		<div class="scene-panel-head">
			<h2 id="footnote-heading" class="scene-panel-title">Non-GitHub Entries &amp; Data Notes</h2>
			<p class="scene-panel-sub">
				{scene.non_github.entries} entries without a GitHub repository
			</p>
		</div>

		<p class="footnote-lead">
			Charts and maker rankings above use canonical tracked GitHub releases ({scene.totals.releases}
			tags across {scene.totals.repositories} repositories). Separately,
			<strong>{scene.non_github.entries}</strong> catalog entries do not have a GitHub repository:
			<strong>{scene.non_github.with_manual_released_date}</strong> carry a manual release date,
			<strong>{scene.non_github.with_watch}</strong> are watched externally ({scene.non_github.with_cached_feed}
			cached feed), and <strong>{scene.non_github.known_releases}</strong> releases are recorded ({scene.non_github.undated_releases}
			undated). Any unrecorded count or date is shown as <em>not recorded</em>, never guessed.
		</p>

		{#if nonGithubRecords.length}
			<details class="ng-details">
				<summary class="ng-summary">
					Show all {nonGithubRecords.length} non-GitHub entries
				</summary>
				<ul class="ng-list">
					{#each nonGithubRecords as rec (rec.id)}
						<li class="ng-row">
							<div class="ng-left">
								<a class="ng-name" href="{base}{rec.path}">{rec.name}</a>
								<span
									class="chip chip-category rank-chip"
									style="--pad-glow: {sectionGlow(rec.section)}"
									>{sectionSingularLabel(rec.section)}</span
								>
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
	/* —— Scene Hero Band (matches HomeHero MPC screen grammar) —— */
	.scene-hero {
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-text);
		border-bottom: 4px solid var(--mpc-body-recess);
		padding: 1.2rem 0 1.5rem;
		margin-bottom: 1.35rem;
	}

	.scene-hero-inner {
		width: min(1200px, 100% - 2rem);
		margin-inline: auto;
	}

	.scene-screen {
		background: #000;
		border: 1px solid #404048;
		border-radius: 8px;
		padding: 1.3rem 1.45rem;
		box-shadow: 0 1px 0 rgb(255 255 255 / 0.06);
		display: grid;
		gap: 1.05rem;
	}

	.scene-head-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.9rem 1.5rem;
	}

	.scene-kicker {
		display: inline-block;
		margin: 0 0 0.5rem;
		padding: 0.16rem 0.55rem;
		border-radius: 1px;
		background: var(--mpc-screen-white);
		color: #000;
		font-family: var(--font-screen);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.scene-h1 {
		margin: 0 0 0.35rem;
		font-family: var(--font-display);
		font-weight: 600;
		font-size: clamp(1.5rem, 2.8vw, 2.05rem);
		line-height: 1.12;
		color: var(--mpc-screen-white);
	}

	.scene-lead {
		margin: 0;
		font-size: 0.94rem;
		color: #d5d8e0;
		max-width: 62ch;
	}

	.scene-hub-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.hub-pill {
		display: inline-flex;
		align-items: center;
		min-block-size: var(--target-size, 24px);
		padding: 0.34rem 0.7rem;
		background: #141720;
		color: var(--mpc-screen-cyan);
		border: 1px solid #353b4c;
		border-radius: 5px;
		font-family: var(--font-sans);
		font-size: 0.78rem;
		font-weight: 700;
		text-decoration: none;
		transition: border-color 120ms var(--ease-out), background-color 120ms var(--ease-out);
	}

	.hub-pill:hover {
		border-color: var(--mpc-screen-cyan);
		background: #1a1f2c;
		color: var(--mpc-screen-white);
		text-decoration: none;
	}

	.scene-kpi-row {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.scene-kpi {
		background: #14161c;
		border: 1px solid #353946;
		border-radius: 4px;
		padding: 0.65rem 0.85rem;
	}

	.scene-kpi-label {
		font-family: var(--font-screen);
		font-size: 0.7rem;
		color: var(--mpc-screen-grey);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.scene-kpi-val {
		margin: 0.12rem 0 0;
		font-family: var(--font-screen);
		font-size: 1.65rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		line-height: 1.15;
	}

	.scene-kpi-val a {
		color: inherit;
		text-decoration: none;
	}

	.scene-kpi-val a:hover {
		text-decoration: underline;
	}

	.scene-kpi-val.amber {
		color: var(--mpc-screen-amber);
	}

	.scene-kpi-val.cyan {
		color: var(--mpc-screen-cyan);
	}

	.scene-kpi-val.white {
		color: var(--mpc-screen-white);
	}

	.scene-kpi-val.green {
		color: var(--mpc-btn-green);
	}

	.scene-kpi-sub {
		margin: 0.12rem 0 0;
		font-family: var(--font-sans);
		font-size: 0.74rem;
		color: #9ba3b4;
	}

	/* —— Main Dashboard Panels (Issue 1A Quiet Chrome) —— */
	.scene-body {
		display: grid;
		gap: 1.15rem;
	}

	.scene-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.15rem;
	}

	.scene-panel {
		background: #efede9;
		border: 1px solid #b8b3ac;
		border-radius: var(--radius);
		padding: 1.05rem 1.15rem;
		display: grid;
		gap: 0.75rem;
		align-content: start;
		min-width: 0;
	}

	.scene-panel-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.4rem 0.75rem;
		flex-wrap: wrap;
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
		background: var(--mpc-screen-bg);
		border: 1px solid #282b34;
		border-radius: 6px;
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
		background: #dad6d0;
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
		border: 1px solid #282b34;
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
		border: 1px solid #d4d0ca;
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

	/* —— Ranked Lists (Hubs & Active Makers, Hairline Divided) —— */
	.rank-list {
		list-style: none;
		margin: 0;
		padding: 0;
		background: var(--mpc-body-light);
		border: 1px solid #d4d0ca;
		border-radius: 5px;
		overflow: hidden;
	}

	.rank-list > li + li {
		border-top: 1px solid #d7d3cd;
	}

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
		background: #f5f3ef;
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
		width: 34px;
		height: 26px;
		border-radius: 3px;
		border: 1px solid var(--mpc-bezel-black);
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

	.rank-chip {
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

	.ng-details {
		background: var(--mpc-body-light);
		border: 1px solid #d4d0ca;
		border-radius: 5px;
		overflow: hidden;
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
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid #d4d0ca;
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

	.ng-row + .ng-row {
		border-top: 1px solid #d7d3cd;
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
		.scene-grid {
			grid-template-columns: 1fr;
		}

		.scene-kpi-row {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 640px) {
		.scene-hero-inner {
			width: calc(100% - 1.25rem);
		}

		.scene-screen {
			padding: 0.95rem 1rem;
		}

		.scene-kpi-val {
			font-size: 1.32rem;
		}

		.scene-panel {
			padding: 0.9rem 0.95rem;
		}

		.hbar-row {
			grid-template-columns: 82px 1fr 30px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hub-pill {
			transition: none;
		}
	}
</style>
