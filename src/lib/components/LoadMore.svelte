<script>
	import { tick } from 'svelte';

	/** @type {{
	 *   paging: ReturnType<typeof import('#lib/pagination.svelte.js').createPagination>,
	 *   total: number,
	 *   noun: string,
	 *   linkAt: (index: number) => Element | null | undefined
	 * }} */
	let { paging, total, noun, linkAt } = $props();
	const shown = $derived(Math.min(paging.limit, total));
	const remaining = $derived(total - shown);
	const nextBatch = $derived(Math.min(paging.pageSize, remaining));
	const progressPct = $derived(total > 0 ? (shown / total) * 100 : 100);

	/** @param {number} nextLimit */
	async function revealMore(nextLimit) {
		const firstNewIndex = shown;
		paging.reveal(nextLimit, total);
		await tick();
		const nextLink = linkAt(firstNewIndex);
		if (nextLink instanceof HTMLElement) {
			nextLink.focus({ preventScroll: true });
			const rect = nextLink.getBoundingClientRect();
			if (rect.top < 72 || rect.bottom > window.innerHeight) {
				nextLink.scrollIntoView({ block: 'nearest' });
			}
		}
	}
</script>

{#if remaining > 0}
	<div class="load-more">
		<p class="load-more-count" aria-live="polite">
			Showing <strong>{shown}</strong> of {total} {noun}
		</p>
		<div class="load-more-track" aria-hidden="true">
			<div class="load-more-fill" style="width: {progressPct.toFixed(1)}%"></div>
		</div>
		<div class="load-more-actions">
			<button
				type="button"
				class="hw-action-btn orange"
				onclick={() => revealMore(paging.limit + paging.pageSize)}
			>
				Load {nextBatch} more
			</button>
			{#if remaining > paging.pageSize}
				<button
					type="button"
					class="hw-btn"
					onclick={() => revealMore(total)}
				>
					Show all {total}
				</button>
			{/if}
		</div>
	</div>
{/if}
<p class="visually-hidden" role="status" aria-live="polite">{paging.showingAll ? `Showing all ${total} ${noun}.` : ''}</p>

<style>
	.load-more {
		margin-top: 1.75rem;
		display: grid;
		justify-items: center;
		gap: 0.72rem;
		text-align: center;
	}

	.load-more-count {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--mpc-silkscreen-muted);
		font-variant-numeric: tabular-nums;
	}

	.load-more-count strong {
		color: var(--mpc-silkscreen);
	}

	.load-more-track {
		width: min(320px, 100%);
		height: 7px;
		border-radius: 3px;
		background: var(--mpc-body-mid);
		border: 1px solid var(--mpc-panel-border);
		box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.2);
		overflow: hidden;
	}

	.load-more-fill {
		height: 100%;
		background: var(--mpc-btn-orange);
		border-radius: 2px;
		transition: width 200ms var(--ease-out);
	}

	.load-more-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.65rem;
		margin-top: 0.1rem;
	}

	.load-more-actions .hw-action-btn,
	.load-more-actions .hw-btn {
		min-height: 40px;
		padding: 0.55rem 1.15rem;
		font-size: 0.78rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.load-more-fill {
			transition: none;
		}
	}

	@media (max-width: 640px) {
		.load-more {
			margin-top: 1.25rem;
			gap: 0.65rem;
		}

		.load-more-actions {
			width: 100%;
			display: grid;
			grid-template-columns: 1fr auto;
			gap: 0.5rem;
		}

		.load-more-actions:has(> :only-child) {
			grid-template-columns: 1fr;
		}

		.load-more-actions .hw-action-btn,
		.load-more-actions .hw-btn {
			min-height: 44px;
			padding: 0.55rem 0.85rem;
			font-size: 0.72rem;
		}
	}
</style>
