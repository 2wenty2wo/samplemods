<script>
	import { base } from '$app/paths';
	import ReleaseRow from '$lib/components/ReleaseRow.svelte';
	import RssIcon from '$lib/RssIcon.svelte';

	/** @type {{ releases: any[], newEntries?: any[] }} */
	let { releases, newEntries = [] } = $props();

	const hasBoth = $derived(releases.length > 0 && newEntries.length > 0);
	/** @type {'releases' | 'new'} */
	let mobileTab = $state('releases');
	let hydrated = $state(false);

	$effect(() => {
		hydrated = true;
	});

	/** @param {KeyboardEvent} event */
	function onTabKeydown(event) {
		if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			mobileTab = mobileTab === 'releases' ? 'new' : 'releases';
		}
	}
</script>

{#if releases.length || newEntries.length}
	<div class="hw-band top-strips-wrap" class:is-paired={hasBoth} class:is-hydrated={hydrated}>
		{#if hasBoth}
			<div class="mobile-strip-tabs" role="tablist" aria-label="Catalog activity strips">
				<button
					type="button"
					id="strip-tab-releases"
					class="mobile-strip-tab"
					role="tab"
					aria-selected={mobileTab === 'releases'}
					aria-controls="strip-panel-releases"
					onclick={() => (mobileTab = 'releases')}
					onkeydown={onTabKeydown}
				>
					Latest releases · {releases.length}
				</button>
				<button
					type="button"
					id="strip-tab-new"
					class="mobile-strip-tab"
					role="tab"
					aria-selected={mobileTab === 'new'}
					aria-controls="strip-panel-new"
					onclick={() => (mobileTab = 'new')}
					onkeydown={onTabKeydown}
				>
					New in catalog · {newEntries.length}
				</button>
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
								{releases.length} newest ·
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
									<ReleaseRow {rel} compact={true} />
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
							<p class="hw-band-sub">{newEntries.length} newest</p>
						</div>
						<ul class="latest-releases-list mpc-tray mpc-tray-list">
							{#each newEntries as rel (rel.key)}
								<li>
									<ReleaseRow {rel} compact={true} showVersion={false} hrefHash="" />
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

	.mobile-strip-tabs {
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

		.top-strips-wrap.is-paired.is-hydrated .mobile-strip-tabs {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 3px;
			background: #14161c;
			padding: 3px;
			border-radius: 5px;
			border: 1.5px solid #282b34;
			box-shadow: inset 0 1px 3px rgb(0 0 0 / 0.75);
			margin-bottom: 0.5rem;
		}

		.mobile-strip-tab {
			border: none;
			background: transparent;
			color: #c5cad6;
			font-family: var(--font-sans);
			font-size: 0.68rem;
			font-weight: 700;
			text-transform: uppercase;
			letter-spacing: 0.05em;
			padding: 0.42rem 0.4rem;
			min-block-size: var(--target-size, 24px);
			border-radius: 3px;
			text-align: center;
			cursor: pointer;
			transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
		}

		.mobile-strip-tab[aria-selected='true'] {
			background: var(--mpc-btn-orange);
			color: var(--mpc-pad-text);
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

	@media (prefers-reduced-motion: reduce) {
		.mobile-strip-tab {
			transition: none;
		}
	}
</style>
