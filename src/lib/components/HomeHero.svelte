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
			<div class="hero-accent-stripe" aria-hidden="true"></div>
			<div class="hero-layout">
				<div class="hero-copy">
					<p class="mpc-hero-kicker hero-kicker">COMMUNITY CATALOG FOR THE AKAI MPC SAMPLE</p>
					<h1 class="mpc-hero-title hero-headline">
						Custom firmware, synths, games &amp; tools for the <span class="hero-accent">Akai MPC Sample</span>.
					</h1>

					<dl class="mpc-hero-stats hero-stats" aria-label="Catalog statistics">
						<div class="mpc-stat-box">
							<dt>PROJECTS</dt>
							<dd class="stat-orange">{totalMods}</dd>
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

				<div class="hero-mascot-slot" aria-hidden="true">
					<img
						class="hero-mascot-img"
						src="{base}/mascots/wink.svg"
						alt=""
						width="1156"
						height="1225"
						aria-hidden="true"
						decoding="async"
					/>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.hero-band {
		position: relative;
		z-index: 2;
		padding: 3.1rem 0 1.65rem;
		margin-bottom: 2.75rem;
		overflow-x: clip;
	}

	.hero-screen {
		position: relative;
		overflow: visible;
		padding: 1.85rem 1.8rem;
		min-height: 264px;
		display: flex;
		align-items: center;
	}

	.hero-accent-stripe {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 300px;
		background: var(--mpc-screen-cyan);
		border-left: 4px solid #090a0d;
		border-radius: 0 7px 7px 0;
		z-index: 1;
		pointer-events: none;
	}

	.hero-layout {
		position: relative;
		z-index: 2;
		width: 100%;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 360px;
		align-items: center;
		gap: 1.5rem 2rem;
	}

	.hero-copy {
		min-width: 0;
		max-width: 650px;
		display: grid;
		gap: 1rem;
		justify-items: start;
	}

	.hero-kicker {
		margin-bottom: -0.25rem;
		padding: 0.2rem 0.6rem;
		font-size: 0.72rem;
	}

	.hero-headline {
		margin: 0;
		font-size: clamp(1.65rem, 3.1vw, 2.38rem);
		line-height: 1.1;
	}

	.hero-accent {
		color: var(--mpc-btn-orange);
	}

	.stat-orange {
		color: var(--mpc-btn-orange);
	}

	.hero-stats {
		margin-top: 0.25rem;
		gap: 0.6rem;
	}

	.stat-date {
		font-size: 0.92rem;
	}

	.hero-mascot-slot {
		position: relative;
		height: 224px;
		pointer-events: none;
		user-select: none;
	}

	.hero-mascot-img {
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

	@media (max-width: 1120px) {
		.hero-accent-stripe {
			width: 250px;
		}

		.hero-layout {
			grid-template-columns: minmax(0, 1fr) 295px;
			gap: 1.25rem;
		}

		.hero-mascot-img {
			right: -20px;
			top: -54px;
			height: 356px;
		}
	}

	@media (max-width: 640px) {
		.hero-band {
			padding: 2.1rem 0 1rem;
			margin-bottom: 1.05rem;
		}

		.hero-screen {
			padding: 0.95rem 0.9rem;
			min-height: 0;
		}

		/* The headline already says it; the kicker only pushes the catalog down on phones. */
		.hero-kicker {
			display: none;
		}

		.hero-accent-stripe {
			width: 118px;
			bottom: 70px;
			border-radius: 0 7px 0 6px;
			border-bottom: 3px solid #090a0d;
		}

		.hero-layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.85rem;
		}

		.hero-copy {
			gap: 1.05rem;
		}

		.hero-headline {
			font-size: 1.3rem;
			padding-right: 120px;
		}

		.hero-stats {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			width: 100%;
			margin-top: 0;
			gap: 0.4rem;
		}

		.mpc-stat-box {
			min-width: 0;
			padding: 0.36rem 0.48rem;
		}

		.mpc-stat-box dt {
			font-size: 0.62rem;
		}

		.mpc-stat-box dd,
		.stat-date {
			font-size: 0.82rem;
			white-space: nowrap;
		}

		.hero-mascot-slot {
			position: absolute;
			top: -12px;
			right: -2px;
			width: 122px;
			height: 118px;
		}

		.hero-mascot-img {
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
