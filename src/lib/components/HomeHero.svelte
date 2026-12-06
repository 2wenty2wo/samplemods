<script>
	import { base } from '$app/paths';
/** @type {{
	 *   totalMods: number,
	 *   totalMakers: number,
	 *   latestUpdateLabel: string | null
	 * }} */
	let { totalMods, totalMakers, latestUpdateLabel } = $props();
</script>

<section class="mpc-hero-band hero-band" aria-label="Catalog overview">
	<div class="mpc-hero-inner">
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
	</div>
</section>

<style>
	.hero-band {
		padding: 1.35rem 0 1.6rem;
		margin-bottom: 1.25rem;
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
	}
</style>
