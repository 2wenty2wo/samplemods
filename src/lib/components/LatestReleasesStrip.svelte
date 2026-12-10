<script>
	import { base } from '$app/paths';
	import ReleaseRow from '$lib/components/ReleaseRow.svelte';
	import RockerSwitch from '$lib/components/RockerSwitch.svelte';
	import RssIcon from '$lib/RssIcon.svelte';

	/** @type {{ releases: any[], newEntries?: any[] }} */
	let { releases, newEntries = [] } = $props();

	const hasBoth = $derived(releases.length > 0 && newEntries.length > 0);
	/** @type {'releases' | 'new'} */
	let mobileTab = $state('releases');
	let hydrated = $state(false);

	// Phone-only tabs; no counts, because phones show only the newest one or two of each.
	const mobileTabOptions = $derived([
		{
			value: 'releases',
			label: 'Latest releases',
			lit: 'var(--mpc-btn-orange)'
		},
		{
			value: 'new',
			label: 'New in catalog',
			lit: 'var(--mpc-btn-green)'
		}
	]);

	$effect(() => {
		hydrated = true;
	});
</script>

{#if releases.length || newEntries.length}
	<div class="hw-band top-strips-wrap" class:is-paired={hasBoth} class:is-hydrated={hydrated}>
		{#if hasBoth}
			<div class="mobile-strip-rocker">
				<RockerSwitch
					bind:value={mobileTab}
					options={mobileTabOptions}
					ariaLabel="Catalog activity strips"
				/>
			</div>
		{/if}

		<div class="top-strips-grid" class:is-paired={hasBoth}>
			{#if releases.length}
				<section
					id="strip-panel-releases"
					class="strip-panel latest-releases-band"
					class:mobile-hidden={hasBoth && hydrated && mobileTab !== 'releases'}
					style="--band-led: var(--mpc-btn-orange)"
					aria-label="Latest releases"
				>
					<div class="hw-band-inner">
						<div class="hw-band-head">
							<h2 class="silk-heading hw-band-title">Latest releases</h2>
							<p class="hw-band-sub">
								<span class="strip-count">{releases.length} newest ·</span>
								<a href="{base}/releases/">See all releases →</a>
								·
								<a
									class="rss-link"
									href="{base}/releases.xml"
									aria-label="RSS feed of latest releases"
									title="RSS feed"
								><RssIcon /></a>
							</p>
						</div>
						<ul class="latest-releases-list mpc-tray mpc-tray-list">
							{#each releases as rel (rel.key)}
								<li>
									<ReleaseRow {rel} compact={true} showPrerelease={false} />
								</li>
							{/each}
						</ul>
					</div>
				</section>
			{/if}

			{#if newEntries.length}
				<section
					id="strip-panel-new"
					class="strip-panel new-entries-band"
					class:mobile-hidden={hasBoth && hydrated && mobileTab !== 'new'}
					style="--band-led: var(--mpc-btn-green)"
					aria-label="New in the catalog"
				>
					<div class="hw-band-inner">
						<div class="hw-band-head">
							<h2 class="silk-heading hw-band-title">New in the catalog</h2>
							<p class="hw-band-sub"><span class="strip-count">{newEntries.length} newest</span></p>
						</div>
						<ul class="latest-releases-list mpc-tray mpc-tray-list">
							{#each newEntries as rel (rel.key)}
								<li>
									<ReleaseRow {rel} compact={true} showVersion={false} />
								</li>
							{/each}
						</ul>
					</div>
				</section>
			{/if}
		</div>
	</div>
{/if}

<style>
	.top-strips-wrap {
		margin-bottom: 1.15rem;
	}

	.mobile-strip-rocker {
		display: none;
	}

	.top-strips-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.1rem;
		align-items: stretch;
	}

	.top-strips-grid.is-paired {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.strip-panel {
		min-width: 0;
		display: flex;
	}

	.strip-panel .hw-band-inner {
		width: 100%;
		gap: 0.55rem;
		padding: 0.78rem 1rem 0.72rem;
		align-content: start;
	}

	.strip-panel .hw-band-head {
		padding-bottom: 0.48rem;
	}

	.latest-releases-list {
		display: grid;
		gap: 0;
	}

	.rss-link {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		vertical-align: middle;
		text-decoration: none;
	}

	.rss-link::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: 24px;
		height: 24px;
		transform: translate(-50%, -50%);
	}

	.rss-link:hover,
	.rss-link:focus-visible {
		text-decoration: none;
	}

	@media (max-width: 900px) {
		.top-strips-grid.is-paired {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.top-strips-wrap {
			margin-bottom: 0.9rem;
		}

		.top-strips-wrap.is-paired.is-hydrated .mobile-strip-rocker {
			display: block;
			margin-bottom: 0.5rem;
		}

		.mobile-strip-rocker :global(.rocker) {
			width: 100%;
			display: grid;
			grid-template-columns: 1fr 1fr;
		}

		.mobile-strip-rocker :global(.rocker-btn) {
			font-size: 0.68rem;
			padding: 0.38rem 0.35rem;
			letter-spacing: 0.04em;
		}

		/* Active rocker tab already names the panel — avoid repeating the heading inside. */
		.top-strips-wrap.is-paired.is-hydrated .strip-panel .hw-band-title,
		.top-strips-wrap.is-paired.is-hydrated .new-entries-band .hw-band-head {
			display: none;
		}

		.top-strips-wrap.is-paired.is-hydrated .latest-releases-band .hw-band-head {
			justify-content: flex-end;
			padding-bottom: 0.38rem;
		}

		.strip-panel.mobile-hidden {
			display: none;
		}

		.top-strips-grid {
			gap: 0.75rem;
		}

		.strip-panel .hw-band-inner {
			padding: 0.68rem 0.75rem 0.7rem;
			gap: 0.48rem;
		}

		.strip-panel .hw-band-head {
			padding-bottom: 0.4rem;
		}
	}
	/* Phones: two rows per strip so the catalog starts sooner; Releases in the header has the rest. */
	@media (max-width: 640px) {
		.latest-releases-list > li:nth-child(n + 3) {
			display: none;
		}

		/* The tab already names the list, and Releases is in the header; the row only pushes projects down. */
		.strip-panel .hw-band-head {
			display: none;
		}

		.top-strips-wrap {
			margin-bottom: 0.7rem;
		}
	}
	/* Narrowest phones: one release row; "Releases" in the header has the rest. */
	@media (max-width: 380px) {
		.latest-releases-list > li:nth-child(n + 2) {
			display: none;
		}
	}
</style>
