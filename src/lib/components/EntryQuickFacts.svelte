<script>
	import { base } from '$app/paths';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import InstallIcon from '$lib/InstallIcon.svelte';
	import { entryPath, priceFact, sourceFact } from '$lib/categories.js';
	import { formatQuickFactsFirmware } from '$lib/firmware.js';

	/** @type {{
	 *   mod: any,
	 *   byId: Record<string, any>,
	 *   runsOnText: string,
	 *   install: string | null,
	 *   audienceText: string,
	 *   latestRelease: any,
	 *   latestReleaseUrl: string | null,
	 *   updatedDate: string | null,
	 *   formatUpdated: (value: string | number | null | undefined) => string | null,
	 *   editOnGithubUrl?: string,
	 *   reportProblemUrl?: string
	 * }} */
	let {
		mod,
		byId,
		runsOnText,
		install,
		audienceText,
		latestRelease,
		latestReleaseUrl,
		updatedDate,
		formatUpdated,
		editOnGithubUrl = '',
		reportProblemUrl = ''
	} = $props();
	const fwDisplay = $derived(formatQuickFactsFirmware(mod.firmware_lines, mod.firmware));
</script>

<section class="detail-section quick-facts-section" aria-label="Quick facts">
	<h2 class="silk-heading">Quick facts</h2>
	<dl class="spec-dl">
		{#if runsOnText}
			<dt>Runs on</dt>
			<dd>{runsOnText}</dd>
		{/if}

		{#if install}
			<dt>Install</dt>
			<dd class="spec-install-dd">
				<InstallIcon install={mod.install} />
				<a href="#about" title="Setup instructions">{install}</a>
			</dd>
		{/if}

		{#if audienceText}
			<dt>For</dt>
			<dd>{audienceText}</dd>
		{/if}

		<dt>Price</dt>
		<dd>{priceFact(mod.price, mod.price_note)}</dd>

		<dt>Source</dt>
		<dd>{sourceFact(mod.source)}</dd>

		{#if mod.requires?.length}
			<dt>Needs</dt>
			<dd>
				{#each mod.requires as reqId, idx}
					{#if idx > 0}, {/if}
					{#if byId[reqId]}
						<a href="{base}{entryPath(byId[reqId])}">{byId[reqId].name}</a>
					{:else}
						<code>{reqId}</code>
					{/if}
				{/each}
			</dd>
		{/if}

		{#if fwDisplay.primary}
			<dt>Firmware</dt>
			<dd class="spec-fw-dd">
				<span class="fw-lines">{fwDisplay.primary}</span>
				{#if fwDisplay.detail}
					<span class="fw-builds">{fwDisplay.detail}</span>
				{/if}
			</dd>
		{/if}

		{#if mod.license}
			<dt>Licence</dt>
			<dd>{mod.license}</dd>
		{/if}

		{#if latestRelease?.tag}
			<dt>Latest release</dt>
			<dd>
				{#if latestReleaseUrl && mod.status !== 'removed'}
					<a href={latestReleaseUrl} rel="noopener noreferrer" target="_blank">
						{latestRelease.label ?? latestRelease.tag}
					</a>
				{:else}
					{latestRelease.label ?? latestRelease.tag}
				{/if}
				{#if formatUpdated(latestRelease.published_at)}
					<span class="release-date">· {formatUpdated(latestRelease.published_at)}</span>
				{/if}
			</dd>
		{/if}

		{#if updatedDate}
			<dt>Updated</dt>
			<dd>{updatedDate}</dd>
		{/if}

		{#if mod.contributors != null}
			<dt>Contributors</dt>
			<dd>{mod.contributors}</dd>
		{/if}

		{#if mod.open_issues != null && mod.repo && mod.status !== 'removed'}
			<dt>Open issues &amp; pull requests</dt>
			<dd>
				<a
					href="https://github.com/{mod.repo}/issues"
					rel="noopener noreferrer"
					target="_blank"
				>
					{mod.open_issues}
				</a>
			</dd>
		{/if}
	</dl>
	{#if (editOnGithubUrl && editOnGithubUrl !== '#') || reportProblemUrl}
		<div class="quick-facts-footer">
			{#if editOnGithubUrl && editOnGithubUrl !== '#'}
				<a
					class="quick-facts-edit"
					href={editOnGithubUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="quick-facts-edit-cta">Edit this page&nbsp;<ExternalIcon /></span>
				</a>
			{/if}
			{#if reportProblemUrl}
				{#if editOnGithubUrl && editOnGithubUrl !== '#'}
					<span class="quick-facts-sep" aria-hidden="true">·</span>
				{/if}
				<a
					class="quick-facts-edit"
					href={reportProblemUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="quick-facts-edit-cta">Report a problem&nbsp;<ExternalIcon /></span>
				</a>
			{/if}
		</div>
	{/if}
</section>

<style>
/* —— Screen-Styled Quick Facts Readout —— */

.spec-dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		margin: 0;
		background: var(--mpc-screen-bg);
		border: 2px solid #262930;
		border-left: 4px solid var(--pad-glow, var(--mpc-screen-yellow));
		border-radius: 6px;
		overflow: hidden;
		font-family: var(--font-mono);
		box-shadow: inset 0 2px 6px rgb(0 0 0 / 0.65);
	}

.spec-dl dt,
	.spec-dl dd {
		margin: 0;
		padding: 0.55rem 0.85rem;
		border-bottom: 1px solid #1a1d24;
		font-size: 0.82rem;
		line-height: 1.4;
	}

.spec-dl dt {
		color: var(--mpc-screen-cyan);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 0.7rem;
		font-weight: 700;
		background: #10131a;
		display: flex;
		align-items: center;
	}

.spec-dl dd {
		color: var(--mpc-screen-yellow);
		min-width: 0;
		overflow-wrap: anywhere;
	}

.spec-dl > :nth-last-child(-n + 2) {
		border-bottom: none;
	}

.spec-dl dd a {
		color: var(--mpc-screen-cyan);
	}

.spec-dl code {
		font-family: var(--font-mono);
		font-size: 0.92em;
		color: var(--mpc-screen-text);
	}

.spec-install-dd {
		display: flex;
		align-items: center;
		gap: 0.35em;
	}

.spec-fw-dd {
		display: grid;
		gap: 0.15rem;
	}

.fw-lines {
		font-weight: 700;
		color: var(--mpc-screen-yellow);
	}

.fw-builds {
		font-size: 0.72rem;
		color: var(--mpc-screen-text);
		opacity: 0.72;
	}

.release-date {
		color: var(--mpc-screen-text);
		opacity: 0.75;
	}

.quick-facts-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 0.45rem;
		margin-top: -0.25rem;
	}

.quick-facts-sep {
		color: var(--mpc-silkscreen-muted);
		font-size: 0.76rem;
		opacity: 0.6;
	}

.quick-facts-edit {
		justify-self: start;
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3em;
		min-block-size: var(--target-size);
		font-family: var(--font-sans);
		font-size: 0.76rem;
		line-height: 1.35;
		color: var(--mpc-silkscreen-muted);
		text-decoration: none;
		transition: color 120ms ease;
	}

.quick-facts-edit-cta {
		font-weight: 700;
		color: var(--mpc-pad-text);
		text-decoration: underline;
		text-underline-offset: 0.16em;
		text-decoration-color: rgb(27 28 32 / 0.35);
		transition: text-decoration-color 120ms ease;
	}

.quick-facts-edit:hover,
.quick-facts-edit:focus-visible {
		color: var(--mpc-pad-text);
	}

.quick-facts-edit:hover .quick-facts-edit-cta,
.quick-facts-edit:focus-visible .quick-facts-edit-cta {
		text-decoration-color: currentColor;
	}
</style>
