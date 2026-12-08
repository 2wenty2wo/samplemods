<script>
	import CheckIcon from '$lib/CheckIcon.svelte';

	/** @type {{
	 *   state: 'ok' | 'fail' | 'unknown' | 'none',
	 *   firmware?: string,
	 *   title?: string,
	 *   reportUrl?: string
	 * }} */
	let { state, firmware = '', title = '', reportUrl = '' } = $props();

	const DEFAULT_LABELS = {
		ok: 'Boots',
		fail: "Didn't boot",
		unknown: 'Not confirmed',
		none: 'Not listed'
	};

	const stateLabel = $derived(DEFAULT_LABELS[state] ?? 'Not listed');
	const isChip = $derived(Boolean(firmware));
	const isLink = $derived(state === 'unknown' && Boolean(reportUrl));
	const resolvedTitle = $derived(
		title ||
			(firmware
				? state === 'ok'
					? `Boots on ${firmware}`
					: state === 'fail'
						? `Didn't boot on ${firmware}`
						: state === 'unknown'
							? `Not confirmed on ${firmware} — report result`
							: `Not listed on ${firmware}`
				: '')
	);
	const linkAriaLabel = $derived(
		resolvedTitle
			? `${resolvedTitle}${resolvedTitle.toLowerCase().includes('report') ? '' : ' — report boot result'}`
			: firmware
				? `Report boot result on firmware ${firmware}`
				: 'Report boot result'
	);
	const srStatusText = $derived.by(() => {
		if (!resolvedTitle) return '';
		if (/\b(?:boots?|didn't boot|doesn't boot|not confirmed|not yet|not listed)\b/i.test(resolvedTitle)) {
			return resolvedTitle;
		}
		return `${stateLabel} — ${resolvedTitle}`;
	});
</script>

{#snippet glyph()}
	{#if state === 'ok'}
		<CheckIcon />
	{:else if state === 'fail'}
		<!-- x-circle (fill) from Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://github.com/phosphor-icons/core/blob/main/LICENSE -->
		<svg
			class="fw-x-icon"
			viewBox="0 0 256 256"
			width="1em"
			height="1em"
			fill="currentColor"
			aria-hidden="true"
			focusable="false"
		>
			<path
				d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
			/>
		</svg>
	{:else if state === 'unknown'}
		<span class="fw-glyph" aria-hidden="true">?</span>
	{:else}
		<span class="fw-glyph" aria-hidden="true">—</span>
	{/if}
{/snippet}

{#if isChip}
	{#if isLink}
		<a
			class="boot-fw-chip fw-unknown is-link"
			href={reportUrl}
			target="_blank"
			rel="noopener noreferrer"
			title={resolvedTitle}
			aria-label={linkAriaLabel}
		>
			<span class="boot-fw-chip-label">{firmware}</span>
			{@render glyph()}
		</a>
	{:else}
		<span class="boot-fw-chip fw-{state}" title={resolvedTitle || undefined}>
			<span class="boot-fw-chip-label">{firmware}</span>
			{@render glyph()}
			<span class="visually-hidden"> {stateLabel}</span>
		</span>
	{/if}
{:else if isLink}
	<a
		class="fw-status fw-unknown is-link"
		href={reportUrl}
		target="_blank"
		rel="noopener noreferrer"
		title={resolvedTitle || undefined}
		aria-label={linkAriaLabel}
	>
		{@render glyph()}
	</a>
{:else if resolvedTitle}
	<span class="fw-status fw-{state}" title={resolvedTitle}>
		{@render glyph()}
		<span class="visually-hidden">{srStatusText}</span>
	</span>
{:else}
	<span class="fw-status fw-{state}" aria-hidden="true">
		{@render glyph()}
	</span>
{/if}

<style>
	.boot-fw-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.12rem 0.4rem;
		border-radius: 4px;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		line-height: 1.2;
		border: 1.5px solid #282b34;
		background: var(--mpc-body-light);
		color: var(--mpc-silkscreen-muted);
		text-decoration: none;
		white-space: nowrap;
		transition: border-color 120ms ease, color 120ms ease, background 120ms ease;
	}

	.boot-fw-chip-label {
		color: var(--mpc-pad-text);
	}

	.fw-status {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-mono);
		font-size: 0.95rem;
		font-weight: 700;
		line-height: 1;
		color: var(--mpc-silkscreen-muted);
		text-decoration: none;
		vertical-align: middle;
	}

	.boot-fw-chip :global(.check-icon),
	.fw-status :global(.check-icon),
	.fw-x-icon {
		display: inline-block;
		margin-right: 0;
		vertical-align: middle;
		flex-shrink: 0;
	}

	.boot-fw-chip :global(.check-icon),
	.boot-fw-chip .fw-x-icon {
		width: 1.05em;
		height: 1.05em;
	}

	.fw-ok {
		color: #1f7a2e;
	}

	.fw-fail {
		color: #b83232;
	}

	.fw-unknown,
	.fw-none {
		color: var(--mpc-silkscreen-muted);
	}

	.fw-glyph {
		display: inline-block;
		min-width: 0.7em;
		text-align: center;
		line-height: 1;
	}

	a.boot-fw-chip.is-link {
		cursor: pointer;
	}

	a.fw-status.is-link {
		min-width: 1.5rem;
		min-height: 1.5rem;
		border-radius: 4px;
		cursor: pointer;
		transition: color 120ms ease, background 120ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		a.boot-fw-chip.is-link:hover {
			color: var(--mpc-pad-text);
			border-color: var(--mpc-pad-text);
			background: color-mix(in srgb, var(--mpc-body-mid) 35%, var(--mpc-body-light));
		}

		a.fw-status.is-link:hover {
			color: var(--mpc-pad-text);
			background: rgb(27 28 32 / 0.08);
		}
	}

	a.boot-fw-chip.is-link:focus-visible,
	a.fw-status.is-link:focus-visible {
		color: var(--mpc-pad-text);
		outline: 2px solid var(--mpc-btn-orange);
		outline-offset: 2px;
	}

	@media (pointer: coarse), (max-width: 820px) {
		.boot-fw-chip {
			min-height: 2.75rem;
			min-width: 2.75rem;
			justify-content: center;
			padding: 0.25rem 0.55rem;
		}

		a.fw-status.is-link {
			min-width: 2.75rem;
			min-height: 2.75rem;
		}
	}
</style>
