<script>
	import { base } from '$app/paths';
	/** @type {{
	 *   totalMods: number,
	 *   totalMakers: number,
	 *   latestUpdateLabel: string | null,
	 *   mascot?: '0' | '1' | '2' | '3' | '4' | '5' | '6',
	 *   mascotBg?: 'orange' | 'a' | 'b' | 'c' | 'd' | 'e'
	 * }} */
	let { totalMods, totalMakers, latestUpdateLabel, mascot = '4', mascotBg = 'orange' } = $props();

	/** Interactive pose state for Variant 5 (?mascot=5). */
	const POSES = /** @type {const} */ ([
		{ id: 'wink', pad: 'A', label: 'V-SIGN', file: 'wink.svg' },
		{ id: 'sdcard', pad: 'B', label: 'SD CARD', file: 'sdcard.svg' },
		{ id: 'whistle', pad: 'C', label: 'WHISTLE', file: 'whistle.svg' },
		{ id: 'calendar', pad: 'D', label: 'UPDATES', file: 'calendar.svg' }
	]);

	let activePose = $state(/** @type {'wink' | 'sdcard' | 'whistle' | 'calendar'} */ ('wink'));
	let snapTick = $state(0);

	/** @param {'wink' | 'sdcard' | 'whistle' | 'calendar'} next */
	function setPose(next) {
		if (activePose === next) return;
		activePose = next;
		snapTick += 1;
	}

	function cyclePose() {
		const idx = POSES.findIndex((p) => p.id === activePose);
		const next = POSES[(idx + 1) % POSES.length].id;
		setPose(next);
	}
</script>

<section
	class="mpc-hero-band hero-band"
	data-mascot={mascot}
	data-mascot-bg={mascot === '4' ? mascotBg : undefined}
	aria-label="Catalog overview"
>
	<div class="mpc-hero-inner">
		{#if mascot === '0'}
			<div class="mpc-hero-screen hero-screen">
				<div class="mpc-hero-top">
					<div class="hero-title-group">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title hero-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>
					</div>

					<dl class="mpc-hero-stats" aria-label="Catalog statistics">
						<div class="mpc-stat-box">
							<dt>PROJECTS</dt>
							<dd class="stat-amber">{totalMods}</dd>
						</div>
						<div class="mpc-stat-box">
							<dt>MAKERS</dt>
							<dd class="stat-white"><a href="{base}/makers/" aria-label="Browse {totalMakers} makers">{totalMakers}</a></dd>
						</div>
						<div class="mpc-stat-box">
							<dt>LATEST UPDATE</dt>
							<dd class="stat-cyan stat-date">{latestUpdateLabel ?? '—'}</dd>
						</div>
					</dl>
				</div>
			</div>
		{:else if mascot === '1' || mascot === '2' || mascot === '3'}
			<div class="mpc-hero-screen hero-screen">
				<div class="hero-mascot-layout">
					<div class="hero-copy-col">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title hero-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>

						<dl class="mpc-hero-stats hero-stats-inline" aria-label="Catalog statistics">
							<div class="mpc-stat-box">
								<dt>PROJECTS</dt>
								<dd class="stat-amber">{totalMods}</dd>
							</div>
							<div class="mpc-stat-box">
								<dt>MAKERS</dt>
								<dd class="stat-white"><a href="{base}/makers/" aria-label="Browse {totalMakers} makers">{totalMakers}</a></dd>
							</div>
							<div class="mpc-stat-box">
								<dt>LATEST UPDATE</dt>
								<dd class="stat-cyan stat-date">{latestUpdateLabel ?? '—'}</dd>
							</div>
						</dl>
					</div>

					<div class="hero-mascot-stage" aria-hidden="true">
						<div class="mascot-card-bg"></div>
						<div class="mascot-clip-back">
							<img
								class="mascot-img mascot-back"
								src="{base}/mascots/whistle.svg"
								alt=""
								decoding="async"
							/>
						</div>
						<div class="mascot-card-frame"></div>
						<div class="mascot-front-clip">
							<img
								class="mascot-img mascot-front"
								src="{base}/mascots/whistle.svg"
								alt=""
								decoding="async"
							/>
						</div>
					</div>
				</div>
			</div>
		{:else if mascot === '4'}
			<!-- Variant 4 (GIANT): The mascot IS the hero — huge running V-sign mascot bursting top, right & down into the page -->
			<div class="mpc-hero-screen hero-screen v4-screen">
				{#if mascotBg === 'orange' || mascotBg === 'e'}
					<div class="v4-amber-stripe v4-bg-{mascotBg}" aria-hidden="true"></div>
				{:else if mascotBg === 'b'}
					<div class="v4-bg-layer v4-bg-dots" aria-hidden="true">
						<svg class="v4-pattern-svg" width="100%" height="100%" aria-hidden="true">
							<defs>
								<pattern id="v4-speaker-dots" width="12" height="12" patternUnits="userSpaceOnUse">
									<circle cx="6" cy="6" r="2.3" fill="#404048" />
								</pattern>
							</defs>
							<rect width="100%" height="100%" fill="url(#v4-speaker-dots)" />
						</svg>
					</div>
				{:else if mascotBg === 'c'}
					<div class="v4-bg-layer v4-bg-pads" aria-hidden="true">
						{#each Array(16) as _, idx (idx)}
							<span class="v4-pad-cell"></span>
						{/each}
					</div>
				{:else if mascotBg === 'd'}
					<div class="v4-bg-layer v4-bg-frame" aria-hidden="true"></div>
				{/if}
				<div class="v4-layout">
					<div class="v4-copy">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title v4-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>

						<dl class="mpc-hero-stats v4-stats" aria-label="Catalog statistics">
							<div class="mpc-stat-box">
								<dt>PROJECTS</dt>
								<dd class="stat-amber">{totalMods}</dd>
							</div>
							<div class="mpc-stat-box">
								<dt>MAKERS</dt>
								<dd class="stat-white"><a href="{base}/makers/" aria-label="Browse {totalMakers} makers">{totalMakers}</a></dd>
							</div>
							<div class="mpc-stat-box">
								<dt>LATEST UPDATE</dt>
								<dd class="stat-cyan stat-date">{latestUpdateLabel ?? '—'}</dd>
							</div>
						</dl>
					</div>

					<div class="v4-giant-slot" aria-hidden="true">
						<img
							class="v4-giant-img"
							src="{base}/mascots/wink.svg"
							alt=""
							decoding="async"
						/>
					</div>
				</div>
			</div>
		{:else if mascot === '5'}
			<!-- Variant 5 (POSE SWAP): Reactive hero mascot snapping instantaneously on stat hover/focus or MPC bank pad click -->
			<div class="mpc-hero-screen hero-screen v5-screen">
				<div class="v5-layout">
					<div class="v5-copy">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title v5-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>

						<dl class="mpc-hero-stats v5-stats" aria-label="Catalog statistics">
							<div
								role="presentation"
								class="mpc-stat-box v5-stat"
								class:is-active={activePose === 'sdcard'}
								data-pose-trigger="sdcard"
								onmouseenter={() => setPose('sdcard')}
								onfocusin={() => setPose('sdcard')}
							>
								<dt>PROJECTS</dt>
								<dd class="stat-amber">{totalMods}</dd>
							</div>
							<div
								role="presentation"
								class="mpc-stat-box v5-stat"
								class:is-active={activePose === 'whistle'}
								data-pose-trigger="whistle"
								onmouseenter={() => setPose('whistle')}
								onfocusin={() => setPose('whistle')}
							>
								<dt>MAKERS</dt>
								<dd class="stat-white"><a href="{base}/makers/" aria-label="Browse {totalMakers} makers">{totalMakers}</a></dd>
							</div>
							<div
								role="presentation"
								class="mpc-stat-box v5-stat"
								class:is-active={activePose === 'calendar'}
								data-pose-trigger="calendar"
								onmouseenter={() => setPose('calendar')}
								onfocusin={() => setPose('calendar')}
							>
								<dt>LATEST UPDATE</dt>
								<dd class="stat-cyan stat-date">{latestUpdateLabel ?? '—'}</dd>
							</div>
						</dl>

						<div class="v5-bank-row" role="group" aria-label="Mascot pose bank">
							{#each POSES as p (p.id)}
								<button
									type="button"
									class="v5-bank-pad"
									class:is-active={activePose === p.id}
									aria-pressed={activePose === p.id}
									onclick={() => setPose(p.id)}
								>
									<span class="v5-pad-key">{p.pad}</span>
									<span>{p.label}</span>
								</button>
							{/each}
						</div>
					</div>

					<div class="v5-stage-col">
						<div
							class="v5-stage"
							data-active-pose={activePose}
							onclick={cyclePose}
							aria-hidden="true"
						>
							<div class="v5-stage-bg"></div>
							<div class="v5-stage-frame"></div>
							{#key snapTick}
								<div class="v5-pose-stack">
									{#each POSES as p (p.id)}
										<img
											class="v5-pose-img v5-pose-{p.id}"
											class:is-visible={activePose === p.id}
											src="{base}/mascots/{p.file}"
											alt=""
											decoding="async"
										/>
									{/each}
								</div>
							{/key}
						</div>
					</div>
				</div>
			</div>
		{:else}
			<!-- Variant 6 (BOLDEST — SPLIT HARDWARE CRATE-DIGGER BILLBOARD): Two-tone MPC split deck (#000 LCD + #e6e3df chassis bay) -->
			<div class="v6-deck">
				<div class="v6-lcd">
					<div class="v6-lcd-main">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title v6-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>
					</div>

					<dl class="mpc-hero-stats v6-stats" aria-label="Catalog statistics">
						<div class="mpc-stat-box">
							<dt>PROJECTS</dt>
							<dd class="stat-amber">{totalMods}</dd>
						</div>
						<div class="mpc-stat-box">
							<dt>MAKERS</dt>
							<dd class="stat-white"><a href="{base}/makers/" aria-label="Browse {totalMakers} makers">{totalMakers}</a></dd>
						</div>
						<div class="mpc-stat-box">
							<dt>LATEST UPDATE</dt>
							<dd class="stat-cyan stat-date">{latestUpdateLabel ?? '—'}</dd>
						</div>
					</dl>
				</div>

				<div class="v6-chassis-bay" aria-hidden="true">
					<div class="v6-bay-surface"></div>
					<div class="v6-bay-frame"></div>
					<img
						class="v6-crate-img"
						src="{base}/mascots/crate.svg"
						alt=""
						decoding="async"
					/>
				</div>
			</div>
		{/if}
	</div>
</section>

<style>
	.hero-band {
		position: relative;
		z-index: 2;
		padding: 1.35rem 0 1.6rem;
		margin-bottom: 1.25rem;
		overflow-x: clip;
	}

	.hero-title-group {
		max-width: 640px;
	}

	.hero-kicker {
		margin-bottom: 0.7rem;
		padding: 0.2rem 0.6rem;
		font-size: 0.72rem;
	}

	.hero-headline {
		margin: 0;
		font-size: clamp(1.4rem, 2.8vw, 2rem);
		line-height: 1.15;
	}

	.hero-accent {
		color: var(--mpc-screen-amber);
	}

	.stat-date {
		font-size: 0.92rem;
	}

	/* =========================================================================
	   v3 Variants (?mascot=1..3) — kept intact for side-by-side comparison
	   ========================================================================= */
	.hero-band:is([data-mascot='1'], [data-mascot='2'], [data-mascot='3']) .hero-screen {
		position: relative;
		overflow: visible;
		padding: 1.35rem 1.55rem;
	}

	.hero-mascot-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: 1.5rem 2.25rem;
	}

	.hero-copy-col {
		min-width: 0;
		max-width: 660px;
		display: grid;
		gap: 0.9rem;
		justify-items: start;
	}

	.hero-copy-col .hero-kicker {
		margin-bottom: -0.2rem;
	}

	.hero-stats-inline {
		margin-top: 0.15rem;
		gap: 0.55rem;
	}

	.hero-stats-inline .mpc-stat-box {
		padding: 0.38rem 0.72rem;
		min-width: 86px;
	}

	.hero-mascot-stage {
		position: relative;
		flex-shrink: 0;
		pointer-events: none;
		user-select: none;
	}

	.mascot-card-bg,
	.mascot-clip-back,
	.mascot-card-frame,
	.mascot-front-clip {
		position: absolute;
		inset: 0;
		border-radius: 6px;
	}

	.mascot-card-bg {
		z-index: 1;
	}

	.mascot-clip-back {
		z-index: 2;
		overflow: hidden;
	}

	.mascot-card-frame {
		z-index: 3;
		border: 3px solid #090a0d;
		box-sizing: border-box;
	}

	.mascot-front-clip {
		z-index: 4;
		border-radius: 0;
		pointer-events: none;
	}

	.mascot-img {
		position: absolute;
		display: block;
		width: auto;
		max-width: none;
		pointer-events: none;
	}

	.hero-band[data-mascot='1'] {
		padding-top: 1.55rem;
		padding-bottom: 1.2rem;
		margin-bottom: 2.35rem;
	}

	.hero-band[data-mascot='1'] .hero-mascot-stage {
		width: 248px;
		height: 186px;
		margin-right: 0.25rem;
	}

	.hero-band[data-mascot='1'] .mascot-card-bg {
		background: #ff8a1e;
		box-shadow: 7px 7px 0 #262932;
	}

	.hero-band[data-mascot='1'] .mascot-card-frame {
		border-color: #090a0d;
		box-shadow: inset 0 0 0 2px #f6f4f0;
	}

	.hero-band[data-mascot='1'] .mascot-img {
		height: 256px;
		left: 50%;
		top: -4px;
		transform: translateX(-50%);
	}

	.hero-band[data-mascot='1'] .mascot-front-clip {
		clip-path: inset(calc(100% - 6px) -40% -70% -40%);
	}

	.hero-band[data-mascot='1'] .mascot-front {
		filter:
			drop-shadow(2px 0 0 #f6f4f0)
			drop-shadow(-2px 0 0 #f6f4f0)
			drop-shadow(0 2px 0 #f6f4f0)
			drop-shadow(0 -2px 0 #f6f4f0)
			drop-shadow(5px 6px 0 rgb(9 10 13 / 0.36));
	}

	.hero-band[data-mascot='2'] {
		padding-top: 2.75rem;
		padding-bottom: 1.55rem;
		margin-bottom: 1.25rem;
	}

	.hero-band[data-mascot='2'] .hero-mascot-stage {
		width: 266px;
		height: 162px;
		align-self: end;
		margin-bottom: -0.15rem;
	}

	.hero-band[data-mascot='2'] .mascot-card-bg {
		background: #38b6e8;
		box-shadow: 7px 7px 0 #1b2d38;
	}

	.hero-band[data-mascot='2'] .mascot-card-frame {
		border-color: #090a0d;
		box-shadow: inset 0 0 0 2px #f6f4f0;
	}

	.hero-band[data-mascot='2'] .mascot-img {
		height: 316px;
		left: 50%;
		top: -58px;
		transform: translateX(-50%) rotate(2deg);
		animation: mascot-whistle-bob 4.2s ease-in-out infinite;
	}

	.hero-band[data-mascot='2'] .mascot-front-clip {
		clip-path: inset(-65% -40% calc(100% - 6px) -40%);
	}

	.hero-band[data-mascot='2'] .mascot-front {
		filter:
			drop-shadow(2px 0 0 #f6f4f0)
			drop-shadow(-2px 0 0 #f6f4f0)
			drop-shadow(0 2px 0 #f6f4f0)
			drop-shadow(0 -2px 0 #f6f4f0)
			drop-shadow(6px 6px 0 #090a0d);
	}

	@keyframes mascot-whistle-bob {
		0%,
		100% {
			transform: translateX(-50%) translateY(0) rotate(2deg);
		}
		50% {
			transform: translateX(-50%) translateY(-4px) rotate(3deg);
		}
	}

	.hero-band[data-mascot='3'] {
		padding-top: 2.15rem;
		padding-bottom: 1.55rem;
		margin-bottom: 1.25rem;
	}

	.hero-band[data-mascot='3'] .hero-mascot-layout {
		gap: 1.5rem 2.75rem;
	}

	.hero-band[data-mascot='3'] .hero-mascot-stage {
		width: 244px;
		height: 184px;
		margin-right: 0.75rem;
	}

	.hero-band[data-mascot='3'] .mascot-card-bg {
		background: #e2dfd9;
		box-shadow: 7px 7px 0 #ff8a1e;
	}

	.hero-band[data-mascot='3'] .mascot-card-frame {
		border-color: #090a0d;
	}

	.hero-band[data-mascot='3'] .mascot-img {
		height: 248px;
		left: -18px;
		top: -26px;
		transform: rotate(-8deg);
	}

	.hero-band[data-mascot='3'] .mascot-front-clip {
		clip-path: polygon(-55% -55%, 150% -55%, 150% 4px, 4px 4px, 4px 100%, -55% 100%);
	}

	.hero-band[data-mascot='3'] .mascot-front {
		filter:
			drop-shadow(2px 0 0 #f6f4f0)
			drop-shadow(-2px 0 0 #f6f4f0)
			drop-shadow(0 2px 0 #f6f4f0)
			drop-shadow(0 -2px 0 #f6f4f0)
			drop-shadow(5px 5px 0 #090a0d);
	}

	/* =========================================================================
	   Variant 4 (GIANT): Mascot IS the hero (~420px tall, bursting top, right & down onto the page)
	   ========================================================================= */
	.hero-band[data-mascot='4'] {
		padding-top: 3.1rem;
		padding-bottom: 1.65rem;
		margin-bottom: 2.75rem;
	}

	.v4-screen {
		position: relative;
		overflow: visible;
		padding: 1.85rem 1.8rem;
		min-height: 264px;
		display: flex;
		align-items: center;
	}

	.v4-amber-stripe {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 300px;
		background: var(--mpc-btn-orange);
		border-left: 4px solid #090a0d;
		border-radius: 0 7px 7px 0;
		z-index: 1;
		pointer-events: none;
	}

	/* &bg=e: Warm MPC chassis grey (#e6e3df) right bay with crisp amber hairline divider */
	.v4-amber-stripe.v4-bg-e {
		background: #e6e3df;
		border-left: 4px solid var(--mpc-btn-orange);
		box-shadow: inset 0 0 0 10px #e6e3df, inset 0 0 0 12px #c6c1b9;
	}

	/* Shared right-zone background stage for &bg=b, c, d (pure flat site colours, zero gradients/glows) */
	.v4-bg-layer {
		position: absolute;
		top: 14px;
		right: 16px;
		bottom: 14px;
		width: 280px;
		z-index: 1;
		pointer-events: none;
		border-radius: 5px;
	}

	/* &bg=b: MPC speaker-grille halftone dot pattern (inline SVG circles, zero CSS gradients) */
	.v4-bg-dots {
		overflow: hidden;
		border: 1px solid #2b2e38;
	}

	.v4-pattern-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	/* &bg=c: 4x4 MPC pad-grid outline (line-only, existing site grey) */
	.v4-bg-pads {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		grid-template-rows: repeat(4, minmax(0, 1fr));
		gap: 8px;
		padding: 6px;
	}

	.v4-pad-cell {
		border: 1.5px solid #404048;
		border-radius: 4px;
	}

	/* &bg=d: Thin outline frame only (no fill) that the giant mascot still breaks right out of */
	.v4-bg-frame {
		border: 2px solid var(--mpc-btn-orange);
		box-shadow: 6px 6px 0 #262932;
	}

	/* On pure black (&bg=a..d), use dark slate #343844 hard offset shadow so it reads cleanly on #000 and #e6e3df */
	.hero-band[data-mascot='4']:is([data-mascot-bg='a'], [data-mascot-bg='b'], [data-mascot-bg='c'], [data-mascot-bg='d']) .v4-giant-img {
		filter:
			drop-shadow(3px 0 0 #f6f4f0)
			drop-shadow(-3px 0 0 #f6f4f0)
			drop-shadow(0 3px 0 #f6f4f0)
			drop-shadow(0 -3px 0 #f6f4f0)
			drop-shadow(10px 10px 0 #343844);
	}

	.hero-band[data-mascot='4'][data-mascot-bg='e'] .v4-giant-img {
		filter:
			drop-shadow(3px 0 0 #f6f4f0)
			drop-shadow(-3px 0 0 #f6f4f0)
			drop-shadow(0 3px 0 #f6f4f0)
			drop-shadow(0 -3px 0 #f6f4f0)
			drop-shadow(10px 10px 0 rgb(9 10 13 / 0.34));
	}

	.v4-layout {
		position: relative;
		z-index: 2;
		width: 100%;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 360px;
		align-items: center;
		gap: 1.5rem 2rem;
	}

	.v4-copy {
		min-width: 0;
		max-width: 650px;
		display: grid;
		gap: 1rem;
		justify-items: start;
	}

	.v4-copy .hero-kicker {
		margin-bottom: -0.25rem;
	}

	.v4-headline {
		margin: 0;
		font-size: clamp(1.65rem, 3.1vw, 2.38rem);
		line-height: 1.1;
	}

	.v4-stats {
		margin-top: 0.25rem;
		gap: 0.6rem;
	}

	.v4-giant-slot {
		position: relative;
		height: 224px;
		pointer-events: none;
		user-select: none;
	}

	.v4-giant-img {
		position: absolute;
		right: -34px;
		top: -64px;
		height: 406px;
		width: auto;
		max-width: none;
		display: block;
		filter:
			drop-shadow(3px 0 0 #f6f4f0)
			drop-shadow(-3px 0 0 #f6f4f0)
			drop-shadow(0 3px 0 #f6f4f0)
			drop-shadow(0 -3px 0 #f6f4f0)
			drop-shadow(10px 10px 0 #090a0d);
	}

	/* =========================================================================
	   Variant 5 (POSE SWAP): Reactive mascot snapping cleanly between 4 poses
	   ========================================================================= */
	.hero-band[data-mascot='5'] {
		padding-top: 2.6rem;
		padding-bottom: 1.65rem;
		margin-bottom: 1.55rem;
	}

	.v5-screen {
		position: relative;
		overflow: visible;
		padding: 1.65rem 1.75rem;
	}

	.v5-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 330px;
		align-items: center;
		gap: 1.5rem 2.25rem;
	}

	.v5-copy {
		min-width: 0;
		max-width: 660px;
		display: grid;
		gap: 0.9rem;
		justify-items: start;
	}

	.v5-copy .hero-kicker {
		margin-bottom: -0.2rem;
	}

	.v5-headline {
		margin: 0;
		font-size: clamp(1.55rem, 2.95vw, 2.2rem);
		line-height: 1.12;
	}

	.v5-stats {
		margin-top: 0.15rem;
		gap: 0.6rem;
	}

	.v5-stat {
		cursor: pointer;
		border-top: 3px solid #404048;
		transition: border-color 80ms linear, background-color 80ms linear;
	}

	.v5-stat:hover,
	.v5-stat:focus-within,
	.v5-stat.is-active {
		background: #222630;
		border-top-color: var(--mpc-screen-cyan);
	}

	.v5-stat[data-pose-trigger='sdcard']:is(:hover, :focus-within, .is-active) {
		border-top-color: var(--mpc-screen-amber);
	}

	.v5-stat[data-pose-trigger='whistle']:is(:hover, :focus-within, .is-active) {
		border-top-color: var(--mpc-screen-white);
	}

	.v5-bank-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-top: 0.1rem;
	}

	.v5-bank-pad {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.34rem 0.62rem;
		min-block-size: 30px;
		border: 1px solid #404048;
		border-radius: 3px;
		background: #14161c;
		color: #c5cbd8;
		font-family: var(--font-screen);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		cursor: pointer;
	}

	.v5-bank-pad:hover {
		border-color: var(--mpc-screen-cyan);
		color: #fff;
	}

	.v5-bank-pad.is-active {
		background: var(--mpc-screen-cyan);
		border-color: var(--mpc-screen-cyan);
		color: #090a0d;
	}

	.v5-pad-key {
		display: inline-grid;
		place-items: center;
		width: 17px;
		height: 17px;
		border-radius: 2px;
		background: #090a0d;
		color: var(--mpc-screen-white);
		font-size: 0.64rem;
	}

	.v5-bank-pad.is-active .v5-pad-key {
		background: #090a0d;
		color: var(--mpc-screen-cyan);
	}

	.v5-stage-col {
		display: flex;
		justify-content: flex-end;
	}

	.v5-stage {
		position: relative;
		width: 316px;
		height: 224px;
		cursor: pointer;
		user-select: none;
	}

	.v5-stage-bg,
	.v5-stage-frame {
		position: absolute;
		inset: 0;
		border-radius: 6px;
		pointer-events: none;
	}

	.v5-stage-bg {
		z-index: 1;
		background: var(--mpc-screen-cyan);
		box-shadow: 9px 9px 0 #1c242c;
	}

	.v5-stage-frame {
		z-index: 2;
		border: 3px solid #090a0d;
		box-shadow: inset 0 0 0 2px #f6f4f0;
	}

	.v5-pose-stack {
		position: absolute;
		inset: 0;
		z-index: 3;
		pointer-events: none;
		animation: v5-cel-snap 110ms steps(2, end);
	}

	@keyframes v5-cel-snap {
		0% {
			transform: translateY(-5px) scale(1.02);
		}
		100% {
			transform: translateY(0) scale(1);
		}
	}

	.v5-pose-img {
		position: absolute;
		left: 50%;
		bottom: -24px;
		height: 312px;
		width: auto;
		max-width: none;
		transform: translateX(-50%);
		display: none;
		filter:
			drop-shadow(2px 0 0 #f6f4f0)
			drop-shadow(-2px 0 0 #f6f4f0)
			drop-shadow(0 2px 0 #f6f4f0)
			drop-shadow(0 -2px 0 #f6f4f0)
			drop-shadow(8px 8px 0 #090a0d);
	}

	.v5-pose-img.is-visible {
		display: block;
	}

	.v5-pose-sdcard {
		height: 256px;
		bottom: -14px;
	}

	.v5-pose-calendar {
		height: 300px;
		bottom: -20px;
	}

	/* =========================================================================
	   Variant 6 (BOLDEST — SPLIT MPC HARDWARE BILLBOARD): #000 LCD left + #e6e3df chassis bay right with giant crate-digger
	   ========================================================================= */
	.hero-band[data-mascot='6'] {
		padding-top: 2.35rem;
		padding-bottom: 1.35rem;
		margin-bottom: 2.35rem;
	}

	.v6-deck {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.9fr);
		border: 2px solid #404048;
		border-radius: 8px;
		background: #000;
		box-shadow: 0 1px 0 rgb(255 255 255 / 0.06);
	}

	.v6-lcd {
		padding: 1.65rem 1.75rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
		min-width: 0;
	}

	.v6-lcd-main {
		display: grid;
		gap: 0.75rem;
		justify-items: start;
	}

	.v6-lcd-main .hero-kicker {
		margin-bottom: 0;
	}

	.v6-headline {
		margin: 0;
		font-size: clamp(1.55rem, 2.95vw, 2.25rem);
		line-height: 1.12;
	}

	.v6-stats {
		gap: 0.55rem;
		padding-top: 0.75rem;
		border-top: 1px solid #2a2e38;
	}

	.v6-chassis-bay {
		position: relative;
		min-height: 254px;
		border-left: 4px solid var(--mpc-btn-orange);
		pointer-events: none;
		user-select: none;
	}

	.v6-bay-surface {
		position: absolute;
		inset: 0;
		background: #e6e3df;
		border-radius: 0 6px 6px 0;
		z-index: 1;
	}

	.v6-bay-frame {
		position: absolute;
		inset: 10px 10px 10px 10px;
		border: 2px solid #c6c1b9;
		border-radius: 4px;
		z-index: 2;
	}

	.v6-crate-img {
		position: absolute;
		left: 50%;
		bottom: -56px;
		width: 440px;
		height: auto;
		max-width: none;
		transform: translateX(-50%);
		z-index: 3;
		display: block;
		filter:
			drop-shadow(3px 0 0 #f6f4f0)
			drop-shadow(-3px 0 0 #f6f4f0)
			drop-shadow(0 3px 0 #f6f4f0)
			drop-shadow(0 -3px 0 #f6f4f0)
			drop-shadow(8px 8px 0 rgb(9 10 13 / 0.34));
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-band[data-mascot='2'] .mascot-img,
		.v5-pose-stack {
			animation: none;
		}
	}

	/* =========================================================================
	   Desktop 1024px / Tablet tuning
	   ========================================================================= */
	@media (max-width: 1120px) {
		.hero-mascot-layout {
			gap: 1.25rem 1.75rem;
		}

		.hero-band[data-mascot='3'] .hero-mascot-layout {
			gap: 1.25rem 2.1rem;
		}

		.hero-band[data-mascot='1'] .hero-mascot-stage {
			width: 214px;
			height: 168px;
		}

		.hero-band[data-mascot='1'] .mascot-img {
			height: 226px;
			top: -2px;
		}

		.hero-band[data-mascot='2'] .hero-mascot-stage {
			width: 226px;
			height: 146px;
		}

		.hero-band[data-mascot='2'] .mascot-img {
			height: 274px;
			top: -48px;
		}

		.hero-band[data-mascot='3'] .hero-mascot-stage {
			width: 212px;
			height: 164px;
			margin-right: 0.45rem;
		}

		.hero-band[data-mascot='3'] .mascot-img {
			height: 216px;
			left: -14px;
			top: -20px;
		}

		/* v4 at 1024px */
		.v4-amber-stripe {
			width: 250px;
		}

		.v4-bg-layer {
			width: 234px;
		}

		.v4-layout {
			grid-template-columns: minmax(0, 1fr) 295px;
			gap: 1.25rem;
		}

		.v4-giant-img {
			right: -20px;
			top: -54px;
			height: 356px;
		}

		/* v5 at 1024px */
		.v5-layout {
			grid-template-columns: minmax(0, 1fr) 275px;
			gap: 1.25rem 1.6rem;
		}

		.v5-stage {
			width: 266px;
			height: 204px;
		}

		.v5-pose-img {
			height: 276px;
			bottom: -20px;
		}

		.v5-pose-sdcard {
			height: 222px;
		}

		.v5-pose-calendar {
			height: 264px;
		}

		/* v6 at 1024px */
		.v6-deck {
			grid-template-columns: minmax(0, 1.2fr) minmax(290px, 0.85fr);
		}

		.v6-crate-img {
			width: 375px;
			bottom: -46px;
		}
	}

	/* =========================================================================
	   Mobile (<= 640px)
	   ========================================================================= */
	@media (max-width: 640px) {
		.hero-band {
			padding: 0.75rem 0 0.95rem;
			margin-bottom: 0.65rem;
		}

		.hero-screen,
		.hero-band:is([data-mascot='1'], [data-mascot='2'], [data-mascot='3']) .hero-screen {
			padding: 0.75rem 0.85rem;
		}

		.hero-headline {
			font-size: 1.32rem;
		}

		/* Baseline & v1..v3 mobile behavior preserved */
		.hero-band:is([data-mascot='0'], [data-mascot='1'], [data-mascot='2'], [data-mascot='3']) .hero-kicker,
		.hero-band:is([data-mascot='0'], [data-mascot='1'], [data-mascot='2'], [data-mascot='3']) .mpc-hero-stats {
			display: none;
		}

		.mpc-stat-box dd,
		.stat-date {
			font-size: 0.82rem;
			white-space: nowrap;
		}

		.hero-mascot-layout,
		.hero-band[data-mascot='3'] .hero-mascot-layout {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: center;
			gap: 0.85rem;
		}

		.hero-band[data-mascot='1'] {
			padding-top: 0.85rem;
			padding-bottom: 0.85rem;
			margin-bottom: 1.55rem;
		}

		.hero-band[data-mascot='1'] .hero-mascot-stage {
			width: 100px;
			height: 86px;
			margin-right: 2px;
		}

		.hero-band[data-mascot='1'] .mascot-card-bg {
			box-shadow: 4px 4px 0 #262932;
		}

		.hero-band[data-mascot='1'] .mascot-img {
			height: 122px;
			top: -2px;
		}

		.hero-band[data-mascot='2'] {
			padding-top: 1.65rem;
			padding-bottom: 0.9rem;
		}

		.hero-band[data-mascot='2'] .hero-mascot-stage {
			width: 108px;
			height: 76px;
			align-self: end;
			margin-bottom: 0;
		}

		.hero-band[data-mascot='2'] .mascot-card-bg {
			box-shadow: 4px 4px 0 #1b2d38;
		}

		.hero-band[data-mascot='2'] .mascot-img {
			height: 148px;
			top: -32px;
		}

		.hero-band[data-mascot='3'] {
			padding-top: 1.35rem;
			padding-bottom: 0.95rem;
		}

		.hero-band[data-mascot='3'] .hero-mascot-stage {
			width: 102px;
			height: 84px;
			margin-right: 4px;
		}

		.hero-band[data-mascot='3'] .mascot-card-bg {
			box-shadow: 4px 4px 0 #ff8a1e;
		}

		.hero-band[data-mascot='3'] .mascot-img {
			height: 112px;
			left: -10px;
			top: -14px;
		}

		/* —— v4..v6 Mobile: STATS STAY VISIBLE + bold pop-out mascot —— */
		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .hero-kicker {
			display: none;
		}

		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .mpc-hero-stats {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			width: 100%;
			gap: 0.4rem;
		}

		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .mpc-stat-box {
			min-width: 0;
			padding: 0.36rem 0.48rem;
		}

		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .mpc-stat-box dt {
			font-size: 0.62rem;
		}

		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .mpc-stat-box dd,
		.hero-band:is([data-mascot='4'], [data-mascot='5'], [data-mascot='6']) .stat-date {
			font-size: 0.82rem;
			white-space: nowrap;
		}

		/* Mobile Variant 4 (Giant) */
		.hero-band[data-mascot='4'] {
			padding-top: 2.1rem;
			padding-bottom: 1rem;
			margin-bottom: 1.05rem;
		}

		.v4-screen {
			padding: 0.95rem 0.9rem;
			min-height: 0;
		}

		.v4-amber-stripe {
			width: 118px;
			bottom: 70px;
			border-radius: 0 7px 0 6px;
			border-bottom: 3px solid #090a0d;
		}

		.v4-amber-stripe.v4-bg-e {
			box-shadow: inset 0 0 0 6px #e6e3df, inset 0 0 0 7px #c6c1b9;
		}

		.v4-bg-layer {
			top: 8px;
			right: 8px;
			bottom: 74px;
			width: 112px;
		}

		.v4-bg-pads {
			gap: 4px;
			padding: 4px;
		}

		.v4-pad-cell {
			border-width: 1px;
			border-radius: 2px;
		}

		.v4-bg-frame {
			box-shadow: 4px 4px 0 #262932;
		}

		.hero-band[data-mascot='4']:is([data-mascot-bg='a'], [data-mascot-bg='b'], [data-mascot-bg='c'], [data-mascot-bg='d']) .v4-giant-img {
			filter:
				drop-shadow(2px 0 0 #f6f4f0)
				drop-shadow(-2px 0 0 #f6f4f0)
				drop-shadow(0 2px 0 #f6f4f0)
				drop-shadow(0 -2px 0 #f6f4f0)
				drop-shadow(5px 5px 0 #343844);
		}

		.hero-band[data-mascot='4'][data-mascot-bg='e'] .v4-giant-img {
			filter:
				drop-shadow(2px 0 0 #f6f4f0)
				drop-shadow(-2px 0 0 #f6f4f0)
				drop-shadow(0 2px 0 #f6f4f0)
				drop-shadow(0 -2px 0 #f6f4f0)
				drop-shadow(5px 5px 0 rgb(9 10 13 / 0.34));
		}

		.v4-layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.85rem;
		}

		.v4-copy {
			gap: 1.05rem;
		}

		.v4-headline {
			font-size: 1.3rem;
			padding-right: 120px;
		}

		.v4-giant-slot {
			position: absolute;
			top: -12px;
			right: -2px;
			width: 122px;
			height: 118px;
		}

		.v4-giant-img {
			right: -6px;
			top: -28px;
			height: 146px;
			filter:
				drop-shadow(2px 0 0 #f6f4f0)
				drop-shadow(-2px 0 0 #f6f4f0)
				drop-shadow(0 2px 0 #f6f4f0)
				drop-shadow(0 -2px 0 #f6f4f0)
				drop-shadow(5px 5px 0 #090a0d);
		}

		/* Mobile Variant 5 (Pose Swap) */
		.hero-band[data-mascot='5'] {
			padding-top: 2.35rem;
			padding-bottom: 1rem;
			margin-bottom: 0.85rem;
		}

		.v5-screen {
			padding: 0.95rem 0.9rem;
		}

		.v5-layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.85rem;
		}

		.v5-copy {
			gap: 0.7rem;
		}

		.v5-headline {
			font-size: 1.28rem;
			padding-right: 126px;
		}

		.v5-stage-col {
			position: absolute;
			top: 4px;
			right: 8px;
		}

		.v5-stage {
			width: 112px;
			height: 98px;
		}

		.v5-stage-bg {
			box-shadow: 5px 5px 0 #1c242c;
		}

		.v5-pose-img {
			height: 134px;
			bottom: -8px;
		}

		.v5-pose-sdcard {
			height: 108px;
			bottom: -4px;
		}

		.v5-pose-calendar {
			height: 126px;
			bottom: -6px;
		}

		.v5-bank-row {
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			width: 100%;
			gap: 0.3rem;
		}

		.v5-bank-pad {
			justify-content: center;
			padding: 0.28rem 0.25rem;
			gap: 0.25rem;
			font-size: 0.58rem;
			min-block-size: 28px;
		}

		.v5-pad-key {
			width: 15px;
			height: 15px;
			font-size: 0.56rem;
		}

		/* Mobile Variant 6 (Split Hardware Crate-Digger) */
		.hero-band[data-mascot='6'] {
			padding-top: 0.9rem;
			padding-bottom: 0.9rem;
			margin-bottom: 1.95rem;
		}

		.v6-deck {
			grid-template-columns: minmax(0, 1fr);
		}

		.v6-lcd {
			padding: 0.9rem 0.9rem 0.85rem;
			gap: 0.75rem;
		}

		.v6-headline {
			font-size: 1.32rem;
		}

		.v6-stats {
			padding-top: 0.6rem;
		}

		.v6-chassis-bay {
			min-height: 118px;
			border-left: 0;
			border-top: 4px solid var(--mpc-btn-orange);
		}

		.v6-bay-surface {
			border-radius: 0 0 6px 6px;
		}

		.v6-bay-frame {
			inset: 6px;
		}

		.v6-crate-img {
			width: 244px;
			bottom: -34px;
			filter:
				drop-shadow(2px 0 0 #f6f4f0)
				drop-shadow(-2px 0 0 #f6f4f0)
				drop-shadow(0 2px 0 #f6f4f0)
				drop-shadow(0 -2px 0 #f6f4f0)
				drop-shadow(5px 5px 0 rgb(9 10 13 / 0.34));
		}
	}

	/* Narrowest phones */
	@media (max-width: 380px) {
		.mpc-stat-box .stat-date {
			white-space: normal;
		}

		.hero-headline {
			font-size: 1.12rem;
		}
	}
</style>
