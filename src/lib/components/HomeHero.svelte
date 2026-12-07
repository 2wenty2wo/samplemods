<script>
	import { base } from '$app/paths';
	/** @type {{
	 *   totalMods: number,
	 *   totalMakers: number,
	 *   latestUpdateLabel: string | null,
	 *   mascot?: '0' | '1' | '2' | '3' | '4' | '5' | '6'
	 * }} */
	let { totalMods, totalMakers, latestUpdateLabel, mascot = '2' } = $props();
</script>

<section
	class="mpc-hero-band hero-band"
	data-mascot={mascot}
	aria-label="Catalog overview"
>
	<div class="mpc-hero-inner">
		<div class="mpc-hero-screen hero-screen">
			{#if mascot !== '0'}
				<img
					class="hero-mascot"
					src="{base}/mascots/whistle.svg"
					alt=""
					aria-hidden="true"
					decoding="async"
				/>
			{/if}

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
	</div>
</section>

<style>
	.hero-band {
		padding: 1.35rem 0 1.6rem;
		margin-bottom: 1.25rem;
	}

	.hero-screen {
		position: relative;
		overflow: hidden;
	}

	/* Soft backlit screen aura behind the mascot zone so black cartoon limbs and motion bursts separate cleanly from #000. */
	.hero-band:not([data-mascot='0']) .hero-screen {
		background:
			radial-gradient(ellipse 340px 210px at 90% 56%, rgb(56 182 232 / 0.14), rgb(246 244 240 / 0.06) 44%, transparent 74%),
			#000;
	}

	.mpc-hero-top {
		position: relative;
		z-index: 2;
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

	/* True-colour 2-layer mascot SVG (off-white paper + near-black ink, never inverted). */
	.hero-mascot {
		position: absolute;
		z-index: 1;
		display: block;
		width: auto;
		max-width: none;
		pointer-events: none;
		user-select: none;
		filter:
			drop-shadow(0 0 1.2px rgb(246 244 240 / 0.45))
			drop-shadow(0 4px 14px rgb(0 0 0 / 0.6));
	}

	/* 1: Full body standing cleanly beside the stats. */
	.hero-band[data-mascot='1'] .hero-mascot {
		right: 1rem;
		top: 50%;
		height: 148px;
		transform: translateY(-50%);
	}

	.hero-band[data-mascot='1'] .mpc-hero-stats {
		margin-right: 146px;
	}

	/* 2: Medium shot — upper torso/face/knobs cropped cleanly by the bottom edge. */
	.hero-band[data-mascot='2'] .hero-mascot {
		right: 0.65rem;
		top: 8px;
		height: 236px;
	}

	.hero-band[data-mascot='2'] .hero-title-group {
		max-width: 550px;
	}

	.hero-band[data-mascot='2'] .mpc-hero-stats {
		margin-right: 214px;
	}

	/* 3: Close-up — big whistling screen-face + raised glove bleeding off the right/bottom edges. */
	.hero-band[data-mascot='3'] .hero-mascot {
		right: -28px;
		top: -16px;
		height: 336px;
		transform: rotate(2deg);
	}

	.hero-band[data-mascot='3'] .hero-title-group {
		max-width: 520px;
	}

	.hero-band[data-mascot='3'] .mpc-hero-stats {
		margin-right: 268px;
	}

	/* 4: Extreme close-up — oversized face filling the right side behind the stats (stats stay crisp & readable). */
	.hero-band[data-mascot='4'] .hero-mascot {
		right: -28px;
		top: -46px;
		height: 520px;
		opacity: 0.34;
		transform: rotate(3deg);
		filter: drop-shadow(0 0 1px rgb(246 244 240 / 0.25));
	}

	.hero-band[data-mascot='4'] .mpc-stat-box {
		background: rgb(14 15 19 / 0.94);
		border-color: #4f5360;
		box-shadow: 0 2px 10px rgb(0 0 0 / 0.72);
	}

	/* 5: Peeking up from the bottom edge — whistling head, raised hand & burst lines popping up. */
	.hero-band[data-mascot='5'] .hero-mascot {
		right: 0.75rem;
		bottom: -162px;
		height: 292px;
		transform: rotate(4deg);
	}

	.hero-band[data-mascot='5'] .hero-title-group {
		max-width: 545px;
	}

	.hero-band[data-mascot='5'] .mpc-hero-stats {
		margin-right: 228px;
	}

	/* 6: Tilted / dynamic — rotated, casually walking in from the right edge with subtle idle sway. */
	.hero-band[data-mascot='6'] .hero-mascot {
		right: -16px;
		bottom: -38px;
		height: 204px;
		transform: rotate(-11deg);
		animation: mascot-strut 4.4s ease-in-out infinite;
	}

	.hero-band[data-mascot='6'] .hero-title-group {
		max-width: 580px;
	}

	.hero-band[data-mascot='6'] .mpc-hero-stats {
		margin-right: 162px;
	}

	@keyframes mascot-strut {
		0%,
		100% {
			transform: translateY(0) rotate(-11deg);
		}
		50% {
			transform: translateY(-4px) rotate(-9.5deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-band[data-mascot='6'] .hero-mascot {
			animation: none;
		}
	}

	/* Mid-width viewports: keep stats flush right and dim mascot slightly so nothing overlaps or wraps awkwardly. */
	@media (max-width: 1150px) {
		.hero-band .hero-title-group {
			max-width: 600px;
		}

		.hero-band .mpc-hero-stats {
			margin-right: 0;
		}

		.hero-band:not([data-mascot='4']) .hero-mascot {
			opacity: 0.24;
		}

		.hero-band .mpc-stat-box {
			background: rgb(18 18 22 / 0.93);
		}
	}

	@media (max-width: 640px) {
		.hero-band {
			padding: 0.75rem 0 0.95rem;
			margin-bottom: 0.65rem;
		}

		.hero-screen {
			padding: 0.75rem 0.85rem;
		}

		.hero-headline {
			font-size: 1.4rem;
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

		/* Mobile: keep the phone hero tight and headline 100% readable. */
		.hero-band[data-mascot='1'] .hero-title-group {
			padding-right: 68px;
		}

		.hero-band[data-mascot='1'] .hero-mascot {
			right: 0.55rem;
			top: 50%;
			height: 68px;
			opacity: 1;
			transform: translateY(-50%);
		}

		.hero-band[data-mascot='2'] .hero-mascot,
		.hero-band[data-mascot='3'] .hero-mascot,
		.hero-band[data-mascot='6'] .hero-mascot {
			display: none;
		}

		.hero-band[data-mascot='4'] .hero-mascot {
			right: -36px;
			top: -22px;
			height: 230px;
			opacity: 0.16;
		}

		.hero-band[data-mascot='5'] .hero-title-group {
			padding-right: 110px;
		}

		.hero-band[data-mascot='5'] .hero-mascot {
			right: 0.15rem;
			bottom: -56px;
			height: 116px;
			opacity: 0.96;
			transform: rotate(3deg);
		}
	}

	/* Narrowest phones: the date wraps inside its box instead of running past it. */
	@media (max-width: 380px) {
		.mpc-stat-box .stat-date {
			white-space: normal;
		}

		/* Two lines instead of three, so the first project row fits a small phone. */
		.hero-headline {
			font-size: 1.15rem;
		}

		.hero-band[data-mascot='1'] .hero-title-group {
			padding-right: 54px;
		}

		.hero-band[data-mascot='1'] .hero-mascot {
			height: 54px;
		}

		.hero-band[data-mascot='5'] .hero-title-group {
			padding-right: 0;
		}

		.hero-band[data-mascot='5'] .hero-mascot {
			display: none;
		}
	}
</style>
