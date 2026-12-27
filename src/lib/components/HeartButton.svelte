<script>
	import HeartIcon from '#lib/HeartIcon.svelte';
	import { hearts, toggleHeart } from '#lib/hearts.svelte.js';

	/** @type {{
	 *   id: string,
	 *   name: string,
	 *   variant?: 'card' | 'detail'
	 * }} */
	let { id, name, variant = 'card' } = $props();

	const count = $derived(hearts.counts[id] ?? 0);
	const hearted = $derived(Boolean(hearts.hearted[id]));
	const pending = $derived(Boolean(hearts.pending[id]));
	const countUnit = $derived(count === 1 ? ' heart' : ' hearts');

	/** @param {MouseEvent} event */
	function handleClick(event) {
		event.stopPropagation();
		toggleHeart(id);
	}
</script>

{#if hearts.available}
	<button
		type="button"
		class={['heart-btn', variant === 'detail' ? 'is-detail' : 'is-card']}
		aria-pressed={hearted}
		aria-busy={pending ? 'true' : undefined}
		onclick={handleClick}
	>
		<HeartIcon />
		{#if variant === 'detail'}
			<span class="heart-verb">{hearted ? 'Hearted' : 'Heart'}</span>
			<span class="visually-hidden">{hearted ? ` ${name}, remove heart,` : ` ${name},`}</span>
			<span class="heart-count">{count}</span>
			<span class="visually-hidden">{countUnit}</span>
		{:else}
			<span class="visually-hidden">
				{hearted ? `Remove heart from ${name}, ` : `Heart ${name}, `}
			</span>
			<span class="heart-count">{count}</span>
			<span class="visually-hidden">{countUnit}</span>
		{/if}
	</button>
{/if}

<style>
	.heart-btn {
		position: relative;
		z-index: 2;
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-mono);
		font-weight: 700;
		line-height: 1;
		font-variant-numeric: tabular-nums;
		border: 2px solid var(--mpc-btn-socket);
		background: linear-gradient(180deg, var(--mpc-btn-grey-top) 0%, var(--mpc-btn-grey) 100%);
		color: #ffffff;
		box-shadow:
			inset 0 1px 0 var(--mpc-btn-highlight),
			0 2px 0 var(--mpc-btn-socket);
		cursor: pointer;
		transition:
			transform 140ms var(--ease-out),
			background 160ms var(--ease-out),
			color 160ms var(--ease-out),
			filter 120ms ease,
			box-shadow 140ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.heart-btn:hover {
			filter: brightness(1.07);
		}
	}

	.heart-btn:focus-visible {
		outline: 3px solid var(--mpc-focus-ring);
		outline-offset: 2px;
		box-shadow:
			0 0 0 2px var(--mpc-btn-socket),
			inset 0 1px 0 rgb(255 255 255 / 0.35);
	}

	.heart-btn:active {
		transform: translateY(1.5px) scale(0.97);
		box-shadow:
			inset 0 1px 2px rgb(0 0 0 / 0.22),
			0 0.5px 0 var(--mpc-btn-socket);
	}

	.heart-btn[aria-pressed='true'] {
		background: linear-gradient(180deg, #ff9e3d 0%, var(--mpc-btn-orange) 100%);
		color: var(--mpc-btn-lit-ink);
		transform: translateY(1px);
		box-shadow:
			inset 0 1px 0 rgb(255 255 255 / 0.42),
			0 1px 0 var(--mpc-btn-socket),
			0 0 10px rgb(255 138 30 / 0.45);
	}

	.heart-btn[aria-pressed='true']:focus-visible {
		box-shadow:
			0 0 0 2px var(--mpc-btn-socket),
			inset 0 1px 0 rgb(255 255 255 / 0.42),
			0 0 10px rgb(255 138 30 / 0.45);
	}

	/* Card footer button */
	.heart-btn.is-card {
		gap: 0.34rem;
		min-width: 56px;
		min-height: 32px;
		padding: 0.28rem 0.58rem;
		font-size: 0.76rem;
		border-radius: 5px;
	}

	/* 44px touch target expander without inflating compact card rows */
	.heart-btn.is-card::after {
		content: '';
		position: absolute;
		inset: -7px -4px;
	}

	.heart-btn.is-card :global(.heart-icon) {
		width: 0.98rem;
		height: 0.98rem;
	}

	/* Detail page hero button (beside project title) */
	.heart-btn.is-detail {
		gap: 0.48rem;
		min-height: 44px;
		padding: 0.48rem 0.95rem;
		font-size: 0.95rem;
		font-weight: 800;
		border-radius: 6px;
		border-color: #050608;
		box-shadow:
			inset 0 1px 0 var(--mpc-btn-highlight),
			0 3px 0 #050608;
	}

	.heart-btn.is-detail[aria-pressed='true'] {
		box-shadow:
			inset 0 1px 0 rgb(255 255 255 / 0.45),
			0 2px 0 #050608,
			0 0 14px rgb(255 138 30 / 0.52);
	}

	.heart-btn.is-detail :global(.heart-icon) {
		width: 1.15rem;
		height: 1.15rem;
	}

	.heart-verb {
		font-family: var(--font-sans);
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	@media (prefers-reduced-motion: reduce) {
		.heart-btn {
			transition: none;
		}

		.heart-btn:active,
		.heart-btn[aria-pressed='true'] {
			transform: none;
		}
	}

	@media (max-width: 640px) {
		.heart-btn.is-card {
			min-width: 52px;
			min-height: 30px;
			padding: 0.24rem 0.5rem;
			font-size: 0.72rem;
		}

		.heart-btn.is-card :global(.heart-icon) {
			width: 0.88rem;
			height: 0.88rem;
		}

		.heart-btn.is-detail {
			padding: 0.42rem 0.8rem;
			font-size: 0.88rem;
		}
	}
</style>
