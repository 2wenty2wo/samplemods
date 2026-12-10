<script>
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import EntryProse from '$lib/components/EntryProse.svelte';

	/** @type {{
	 *   mod: any,
	 *   isLongReadme: boolean,
	 *   readmeHeadHtml?: string,
	 *   readmeTailHtml?: string,
	 *   siteHost: string | null,
	 *   readmeExpanded: boolean
	 * }} */
	let {
		mod,
		isLongReadme,
		readmeHeadHtml = '',
		readmeTailHtml = '',
		siteHost,
		readmeExpanded = $bindable(false)
	} = $props();

	/** @type {HTMLDivElement | undefined} */
	let tailEl = $state();
	/** @type {HTMLDivElement | undefined} */
	let tailWrapEl = $state();

	$effect(() => {
		if (!tailEl) return;
		if (readmeExpanded) {
			tailEl.removeAttribute('hidden');
		} else if (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			tailEl.setAttribute('hidden', 'until-found');
		}
		const handleBeforeMatch = () => {
			readmeExpanded = true;
		};
		tailEl.addEventListener('beforematch', handleBeforeMatch);
		return () => tailEl.removeEventListener('beforematch', handleBeforeMatch);
	});

	/** @param {TransitionEvent} e */
	function onTailTransitionEnd(e) {
		if (e.target === tailWrapEl && e.propertyName === 'grid-template-rows' && !readmeExpanded) {
			tailEl?.setAttribute('hidden', 'until-found');
		}
	}
</script>

<section id="about" class="detail-section" aria-label="About">
	<h2 class="silk-heading">About</h2>
	{#if mod.readme_html}
		<div
			class="readme-card"
			class:is-clamped={isLongReadme && !readmeExpanded}
			class:is-expanded={isLongReadme && readmeExpanded}
		>
			<div class="readme-viewport">
				{#if isLongReadme && readmeTailHtml}
					<EntryProse html={readmeHeadHtml} className="readme-prose readme-prose-head" />
					<div
						bind:this={tailWrapEl}
						class="readme-tail-wrap"
						ontransitionend={onTailTransitionEnd}
					>
						<div
							bind:this={tailEl}
							id="readme-overflow"
							class="readme-tail"
							inert={!readmeExpanded}
						>
							<EntryProse html={readmeTailHtml} className="readme-prose readme-prose-tail" />
						</div>
					</div>
					<div class="readme-fade" aria-hidden="true"></div>
				{:else}
					<EntryProse html={mod.readme_html} className="readme-prose" />
				{/if}
			</div>

			{#if isLongReadme}
				<div class="readme-toggle-bar">
					<button
						type="button"
						class="hw-action-btn orange readme-toggle-btn"
						aria-expanded={readmeExpanded}
						aria-controls="readme-overflow"
						onclick={() => (readmeExpanded = !readmeExpanded)}
					>
						{readmeExpanded ? 'Show less' : 'Read more'}
					</button>
				</div>
			{/if}

			{#if mod.readme_from_repo && mod.status !== 'removed'}
				<div class="readme-footer">
					<a
						href="https://github.com/{mod.repo}#readme"
						target="_blank"
						rel="noopener noreferrer"
					>
						From the project README on GitHub&nbsp;<ExternalIcon />
					</a>
				</div>
			{:else if !mod.repo && mod.website}
				<div class="readme-footer">
					<a href={mod.website} target="_blank" rel="noopener noreferrer">
						From the maker's page&nbsp;<ExternalIcon />
					</a>
				</div>
			{/if}
		</div>
	{:else}
		<div class="readme-card readme-empty">
			{#if mod.repo && mod.status !== 'removed'}
				<p>
					No project notes here yet. See the project on
					<a href="https://github.com/{mod.repo}" target="_blank" rel="noopener noreferrer">
						GitHub&nbsp;<ExternalIcon />
					</a>.
				</p>
			{:else if mod.website && siteHost}
				<p>
					More details on
					<a href={mod.website} target="_blank" rel="noopener noreferrer">
						{siteHost}&nbsp;<ExternalIcon />
					</a>
				</p>
			{:else}
				<p>No project notes here yet.</p>
			{/if}
		</div>
	{/if}
</section>

<style>
/* —— README / About Card & Prose Styles —— */

.readme-card {
		background: #f4f2ef;
		color: #1c1e24;
		border: 1.5px solid #282b34;
		border-top: 4px solid var(--pad-glow, var(--mpc-btn-orange));
		border-radius: var(--radius);
		box-shadow:
			inset 0 1px 0 rgb(255 255 255 / 0.55),
			0 2px 0 #1b1d24;
		overflow: hidden;
		width: 100%;
	}

.readme-empty {
		padding: 1.25rem 1.4rem;
		color: var(--mpc-silkscreen-muted);
	}

.readme-empty p {
		margin: 0;
	}

.readme-viewport {
		padding: 1.35rem 1.5rem;
		position: relative;
	}

.readme-card.is-clamped .readme-viewport {
		padding-bottom: 1.75rem;
	}

.readme-tail-wrap {
		display: grid;
		grid-template-rows: 0fr;
		opacity: 0;
		transition:
			grid-template-rows 220ms var(--ease-out),
			opacity 200ms var(--ease-out);
	}

.readme-card.is-expanded .readme-tail-wrap {
		grid-template-rows: 1fr;
		opacity: 1;
	}

.readme-tail {
		overflow: hidden;
	}

.readme-tail :global(.readme-prose-tail) {
		padding-top: 0.9rem;
	}

.readme-fade {
		position: absolute;
		inset: auto 0 0 0;
		height: 120px;
		background: linear-gradient(180deg, rgb(244 242 239 / 0) 0%, #f4f2ef 90%);
		pointer-events: none;
		opacity: 1;
		transition: opacity 180ms var(--ease-out);
	}

.readme-card.is-expanded .readme-fade {
		opacity: 0;
	}

@media (prefers-reduced-motion: reduce) {
	.readme-tail-wrap {
		transition: opacity 150ms ease;
	}

	.readme-fade {
		transition: opacity 150ms ease;
	}
}

.readme-toggle-bar {
		display: flex;
		justify-content: center;
		padding: 0.25rem 1.5rem 1rem;
		background: #f4f2ef;
	}

.readme-toggle-btn {
		user-select: none;
	}

.readme-footer {
		padding: 0.65rem 1.5rem;
		background: var(--mpc-body-mid);
		border-top: 1px solid rgb(27 28 32 / 0.14);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		display: flex;
		justify-content: flex-end;
	}

.readme-footer a {
		color: var(--mpc-silkscreen);
		font-weight: 600;
	}

@media (max-width: 960px) {
	.readme-card {
		max-width: 100%;
	}
}

@media (max-width: 720px) {
.readme-viewport {
			padding: 1rem 1.05rem;
		}

.readme-footer {
			padding: 0.55rem 1.05rem;
		}
	}
</style>
