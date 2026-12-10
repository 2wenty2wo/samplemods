<script>
	import { base } from '$app/paths';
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
				</div>

				<div class="hero-mascot-slot" aria-hidden="true">
					<img
						class="hero-mascot-img"
						src="{base}/mascots/wink.svg"
						alt=""
						width="1160"
						height="1229"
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
		/* Top matches the other pages, whose hero sits under a ~27px "← Catalog" crumb. */
		padding: calc(1.7rem + 27px) 0 2.2rem;
		margin-bottom: 2.75rem;
		overflow-x: clip;
	}

	.hero-screen {
		position: relative;
		overflow: visible;
		padding: 1.3rem 1.8rem;
		min-height: 160px;
		display: flex;
		align-items: center;
	}

	.hero-accent-stripe {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		/* Cartoon title-card rays, fanning up from behind the mascot. */
		background: repeating-conic-gradient(from 0deg at calc(100% - 165px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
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

	/* The mascot peeks up from behind the bottom edge and breaks out of the top:
	   this window clips him at the hero's bottom but reaches above its top. */
	.hero-mascot-slot {
		position: absolute;
		right: 20px;
		top: -66px;
		bottom: -1.3rem;
		width: 380px;
		overflow: hidden;
		pointer-events: none;
		user-select: none;
	}

	.hero-mascot-img {
		position: absolute;
		right: 30px;
		top: 0;
		height: 321px;
		width: auto;
		max-width: none;
		display: block;
		filter:
			drop-shadow(10px 10px 0 #090a0d);
	}

	@media (max-width: 1120px) {
		.hero-accent-stripe {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 140px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		}

		.hero-layout {
			grid-template-columns: minmax(0, 1fr) 295px;
			gap: 1.25rem;
		}

		.hero-mascot-slot {
			width: 350px;
		}

		.hero-mascot-img {
			right: 20px;
			height: 310px;
		}
	}

	@media (max-width: 640px) {
		.hero-band {
			padding: 1.4rem 0;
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
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 87px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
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
			padding-right: 128px;
		}

		.hero-mascot-slot {
			top: -36px;
			right: 0;
			bottom: -0.95rem;
			width: 170px;
		}

		.hero-mascot-img {
			right: 2px;
			top: 2px;
			height: 119px;
			filter:
				drop-shadow(5px 5px 0 #090a0d);
		}
	}

	@media (max-width: 380px) {
		.hero-headline {
			font-size: 1.12rem;
		}
	}
</style>
