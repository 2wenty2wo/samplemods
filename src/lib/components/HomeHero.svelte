<script>
	import { base } from '$app/paths';
	/** @type {{
	 *   totalMods: number,
	 *   totalMakers: number,
	 *   latestUpdateLabel: string | null,
	 *   mascot?: '0' | '1' | '2' | '3' | '4' | '5'
	 * }} */
	let { totalMods, totalMakers, latestUpdateLabel, mascot = '5' } = $props();
</script>

<section
	class="mpc-hero-band hero-band"
	data-mascot={mascot}
	style="--mascot-url: url('{base}/mascots/whistle.svg')"
	aria-label="Catalog overview"
>
	<div class="mpc-hero-inner">
		<div class="mpc-hero-screen hero-screen">
			{#if mascot === '1' || mascot === '2' || mascot === '5'}
				<span class="hero-mascot hero-mascot-bg" aria-hidden="true"></span>
			{/if}

			<div class="mpc-hero-top">
				<div class="hero-title-group">
					{#if mascot === '4'}
						<span class="hero-mascot hero-mascot-inline" aria-hidden="true"></span>
					{/if}
					<div class="hero-title-copy">
						<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
						<h1 class="mpc-hero-title hero-headline">
							Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
						</h1>
					</div>
				</div>

				<div class="hero-stats-wrap">
					{#if mascot === '3'}
						<span class="hero-mascot-peek-clip" aria-hidden="true">
							<span class="hero-mascot hero-mascot-peek"></span>
						</span>
					{/if}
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

	.hero-stats-wrap {
		position: relative;
	}

	.stat-date {
		font-size: 0.92rem;
	}

	/* Shared single-colour vector mask so CSS can recolour static/mascots/whistle.svg cleanly. */
	.hero-mascot {
		display: block;
		pointer-events: none;
		user-select: none;
		aspect-ratio: 1065 / 1188;
		background-color: currentColor;
		-webkit-mask-image: var(--mascot-url);
		mask-image: var(--mascot-url);
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
		-webkit-mask-size: contain;
		mask-size: contain;
	}

	/* Option 1: Big tone-on-tone silkscreen watermark behind the stats on the right. */
	.hero-band[data-mascot='1'] .hero-mascot-bg {
		position: absolute;
		right: 1.35rem;
		top: 50%;
		z-index: 1;
		height: 222px;
		color: #e6ecf5;
		opacity: 0.16;
		transform: translateY(-41%) rotate(-4deg);
	}

	.hero-band[data-mascot='1'] .mpc-stat-box {
		background: rgb(22 22 26 / 0.92);
	}

	/* Option 2: Mascot casually walking in from the right edge, framed/cropped by the bezel. */
	.hero-band[data-mascot='2'] .hero-mascot-bg {
		position: absolute;
		right: -20px;
		bottom: -28px;
		z-index: 1;
		height: 186px;
		color: #dce3ee;
		opacity: 0.4;
		transform: rotate(-3deg);
	}

	.hero-band[data-mascot='2'] .hero-stats-wrap {
		margin-right: 128px;
	}

	/* Option 3: Peeking cheerfully up from behind the top edge of the stats bar. */
	.hero-band[data-mascot='3'] .hero-stats-wrap {
		position: relative;
	}

	.hero-band[data-mascot='3'] .mpc-hero-stats {
		position: relative;
		z-index: 2;
	}

	.hero-band[data-mascot='3'] .hero-mascot-peek-clip {
		position: absolute;
		right: 12px;
		bottom: calc(100% - 2px);
		z-index: 1;
		width: 122px;
		height: 68px;
		overflow: hidden;
		pointer-events: none;
	}

	.hero-band[data-mascot='3'] .hero-mascot-peek {
		width: 112px;
		color: #e8edf5;
		opacity: 0.86;
		transform: translate(4px, 3px) rotate(3deg);
	}

	/* Option 4: Crisp solid mascot lockup right beside the headline. */
	.hero-band[data-mascot='4'] .hero-title-group {
		display: flex;
		align-items: center;
		gap: 1.15rem;
		max-width: 740px;
	}

	.hero-band[data-mascot='4'] .hero-mascot-inline {
		flex: 0 0 auto;
		width: 96px;
		color: #eef2f8;
		opacity: 0.95;
	}

	/* Option 5: Accent-coloured LCD line art (screen cyan) with subtle idle bob. */
	.hero-band[data-mascot='5'] .hero-mascot-bg {
		position: absolute;
		right: 1rem;
		top: 50%;
		z-index: 1;
		height: 144px;
		color: var(--mpc-screen-cyan);
		opacity: 0.85;
		filter: drop-shadow(0 0 8px rgb(56 182 232 / 0.25));
		transform: translateY(-50%);
		animation: mascot-bob 4.4s ease-in-out infinite;
	}

	.hero-band[data-mascot='5'] .hero-stats-wrap {
		margin-right: 148px;
	}

	@keyframes mascot-bob {
		0%,
		100% {
			transform: translateY(-50%) rotate(0deg);
		}
		50% {
			transform: translateY(calc(-50% - 5px)) rotate(1.5deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-band[data-mascot='5'] .hero-mascot-bg {
			animation: none;
		}
	}

	/* Medium widths: keep stats flush right and lower right-side mascot opacity so stats never wrap awkwardly. */
	@media (max-width: 1120px) {
		.hero-band[data-mascot='2'] .hero-stats-wrap,
		.hero-band[data-mascot='5'] .hero-stats-wrap {
			margin-right: 0;
		}

		.hero-band[data-mascot='2'] .hero-mascot-bg {
			opacity: 0.14;
		}

		.hero-band[data-mascot='5'] .hero-mascot-bg {
			opacity: 0.18;
			filter: none;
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

		/* Mobile: keep the hero compact and headline 100% crisp. */
		.hero-band[data-mascot='1'] .hero-mascot-bg {
			right: -4px;
			height: 112px;
			opacity: 0.1;
		}

		.hero-band[data-mascot='2'] .hero-mascot-bg,
		.hero-band[data-mascot='3'] .hero-mascot-peek-clip {
			display: none;
		}

		.hero-band[data-mascot='4'] .hero-title-group {
			gap: 0.75rem;
		}

		.hero-band[data-mascot='4'] .hero-mascot-inline {
			width: 52px;
		}

		.hero-band[data-mascot='5'] .hero-mascot-bg {
			right: -4px;
			height: 94px;
			opacity: 0.14;
			filter: none;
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

		.hero-band[data-mascot='4'] .hero-mascot-inline {
			width: 44px;
		}
	}
</style>
