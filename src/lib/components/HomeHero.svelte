<script>
	import { base } from '$app/paths';
	/** @type {{
	 *   totalMods: number,
	 *   totalMakers: number,
	 *   latestUpdateLabel: string | null,
	 *   mascot?: '0' | '1' | '2' | '3'
	 * }} */
	let { totalMods, totalMakers, latestUpdateLabel, mascot = '1' } = $props();
</script>

<section
	class="mpc-hero-band hero-band"
	data-mascot={mascot}
	aria-label="Catalog overview"
>
	<div class="mpc-hero-inner">
		<div class="mpc-hero-screen hero-screen">
			{#if mascot === '0'}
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
			{:else}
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
			{/if}
		</div>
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

	/* —— Reworked hero layout built around the mascot (?mascot=1..3) —— */
	.hero-band:not([data-mascot='0']) .hero-screen {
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

	/* Shared flat-3D layered stage: bg (z1) -> clipped back mascot (z2) -> crisp border frame (z3) -> front pop-out mascot (z4). */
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

	/* =========================================================================
	   Variant 1: Stepping OUT of the bottom edge onto the light page canvas
	   ========================================================================= */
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

	/* Clip strictly at the exact bottom edge of the amber box (drop-shadow lives on inner img, so zero clip-seam line!). */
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

	/* =========================================================================
	   Variant 2: Bursting UP through the top edge, whistling
	   ========================================================================= */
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

	/* Head, whistling face, raised waving glove & 3 whistle lines burst cleanly ABOVE the exact top card border! */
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

	/* =========================================================================
	   Variant 3: Leaning over the side edges — glove grabbing the left border
	   ========================================================================= */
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

	/* Pop-out mask covers ONLY outside the top & left borders of the card: snapping left glove grabs the left border
	   and head/waving hand burst above the top border, with ZERO interior seam and lower legs tucked behind bottom border! */
	.hero-band[data-mascot='3'] .mascot-front-clip {
		clip-path: polygon(
			-55% -55%,
			150% -55%,
			150% 4px,
			4px 4px,
			4px 100%,
			-55% 100%
		);
	}

	.hero-band[data-mascot='3'] .mascot-front {
		filter:
			drop-shadow(2px 0 0 #f6f4f0)
			drop-shadow(-2px 0 0 #f6f4f0)
			drop-shadow(0 2px 0 #f6f4f0)
			drop-shadow(0 -2px 0 #f6f4f0)
			drop-shadow(5px 5px 0 #090a0d);
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-band[data-mascot='2'] .mascot-img {
			animation: none;
		}
	}

	/* Tablet / smaller desktop (e.g. 1024px): keep generous breathing room & zero wrap collision. */
	@media (max-width: 1080px) {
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
	}

	/* Mobile (<= 640px): tailored compact stage beside the headline, still breaking out of its box cleanly. */
	@media (max-width: 640px) {
		.hero-band {
			padding: 0.75rem 0 0.95rem;
			margin-bottom: 0.65rem;
		}

		.hero-screen,
		.hero-band:not([data-mascot='0']) .hero-screen {
			padding: 0.75rem 0.85rem;
		}

		.hero-headline {
			font-size: 1.32rem;
		}

		/* The headline already says it; the kicker only pushes the catalog down on phones. */
		.hero-kicker {
			display: none;
		}

		/* The filter panel right below shows the project count; makers and RSS are in the footer. */
		.mpc-hero-stats {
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

		/* Mobile Variant 1: mini amber card, shoes stepping down onto the light page! */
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

		/* Mobile Variant 2: mini cyan card, whistling head & raised hand bursting up cleanly! */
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

		/* Mobile Variant 3: mini warm-grey card (orange offset shadow), glove reaching over left border! */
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
	}

	/* Narrowest phones: the date wraps inside its box instead of running past it. */
	@media (max-width: 380px) {
		.mpc-stat-box .stat-date {
			white-space: normal;
		}

		.hero-headline {
			font-size: 1.12rem;
		}
	}
</style>
