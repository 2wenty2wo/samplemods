<script>
	import { base } from '$app/paths';
	import CaretIcon from '$lib/CaretIcon.svelte';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import SectionIcon from '$lib/SectionIcon.svelte';
	import { SITE_NAME } from '$lib/site.js';
	import SeoHead from '$lib/SeoHead.svelte';
	import { absoluteUrl, defaultShareImage } from '$lib/seo.js';
	import {
		SECTIONS,
		sectionLabel,
		sectionExplainer,
		parseProjectUrl,
		buildNewEntryYaml,
		githubNewEntryUrl,
		githubNewEntryIssueUrl,
		githubChangeEntryIssueUrl
	} from '$lib/categories.js';

	const title = `Submit a Project · ${SITE_NAME}`;
	const description = `Add or update a catalog project on GitHub. Your change becomes a pull request and you're credited as a contributor once it's merged.`;
	const newEntryIssueUrl = githubNewEntryIssueUrl();
	const changeEntryIssueUrl = githubChangeEntryIssueUrl();

	let projectUrlInput = $state('');
	let selectedSection = $state('mods');

	const parsedProject = $derived(parseProjectUrl(projectUrlInput));
	const hasInput = $derived(projectUrlInput.trim().length > 0);
	const urlInvalid = $derived(hasInput && !parsedProject);
	const isWebsiteUrl = $derived(parsedProject?.kind === 'website');
	const prefilledUrl = $derived(
		parsedProject
			? githubNewEntryUrl(
					selectedSection,
					parsedProject.id,
					buildNewEntryYaml({ ...parsedProject, section: selectedSection })
				)
			: ''
	);

	/** @param {SubmitEvent} event */
	function handleBuilderSubmit(event) {
		event.preventDefault();
		if (prefilledUrl) {
			window.open(prefilledUrl, '_blank', 'noopener,noreferrer');
		}
	}

	const exampleYaml = `name: My Project
description: A concise description of what the project does and where it runs.
repo: owner/repository
# Or omit repo and set website instead:
# website: https://example.com/project
author: owner
install: sd-card
runs_on: [device]
audience: [musician]

# Optional fields makers commonly use:
# firmware: 1.3.0.12, 1.4.0.8
# status: beta              # stable | beta | experimental | archived | concept
# tags: [synth, sequencer]
# hosts: [melodee-sample]   # required for plugins (host app IDs); omit for knob-fx
# downloads:                # replaces the auto "Download latest release" button
#   - label: Download for FW 1.4
#     url: https://github.com/owner/repository/releases/latest`;
</script>

<SeoHead
	{title}
	{description}
	url={absoluteUrl('/submit/', base)}
	image={defaultShareImage(base)}
/>

<section class="mpc-hero-band" aria-label="Contributing guide">
	<div class="mpc-hero-inner">
		<div class="hero-crumb">
			<a href="{base}/">← Catalog</a>
		</div>
		<div class="mpc-hero-screen submit-screen">
			<div class="submit-rays" aria-hidden="true"></div>
			<div class="submit-mascot-slot" aria-hidden="true">
				<img class="submit-mascot-img" src="{base}/mascots/submit.svg" alt="" width="1428" height="1081" />
			</div>
			<p class="mpc-hero-kicker">CONTRIBUTING GUIDE</p>
			<h1 class="mpc-hero-title">Add or update a project</h1>
			<p class="mpc-hero-lead">
				You need a free GitHub account to submit changes for review. You're credited as a contributor
				when your changes are accepted.
			</p>
		</div>
	</div>
</section>

<div class="wrap info-grid">
	<div class="choice-row">
		<article class="choice-card mpc-panel">
			<p class="choice-kicker">Option 1</p>
			<h2>Add a new project</h2>
			<p>
				Paste a project URL and pick a section — we'll pre-fill the file name and starter YAML for
				you.
			</p>

			<form class="repo-builder" onsubmit={handleBuilderSubmit} novalidate>
				<div class="builder-field">
					<label class="builder-label" for="repo-url-input"
						>GitHub repo URL (or project website)</label
					>
					<input
						id="repo-url-input"
						class="builder-input"
						class:is-invalid={urlInvalid}
						type="url"
						inputmode="url"
						autocomplete="off"
						spellcheck="false"
						placeholder="https://github.com/owner/repo"
						bind:value={projectUrlInput}
						aria-invalid={urlInvalid ? 'true' : undefined}
						aria-describedby={urlInvalid
							? 'repo-url-error'
							: isWebsiteUrl
								? 'repo-url-hint'
								: undefined}
					/>
					{#if urlInvalid}
						<p id="repo-url-error" class="builder-error" role="alert">
							Enter a valid URL, e.g. <code>https://github.com/owner/repo</code>.
						</p>
					{:else if isWebsiteUrl}
						<p id="repo-url-hint" class="builder-hint">
							Got a GitHub repo? Paste that instead. Releases, stars and updates then fill in
							automatically.
						</p>
					{/if}
				</div>

				<div class="builder-field">
					<label class="builder-label" for="entry-section-select">Section</label>
					<select
						id="entry-section-select"
						class="builder-select"
						bind:value={selectedSection}
						aria-describedby="entry-section-hint"
					>
						{#each SECTIONS as section (section)}
							<option value={section}>{sectionLabel(section)}</option>
						{/each}
					</select>
					<p id="entry-section-hint" class="builder-hint">{sectionExplainer(selectedSection)}</p>
				</div>

				<div class="card-actions">
					{#if prefilledUrl}
						<a
							class="hw-action-btn orange"
							href={prefilledUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>Open pre-filled file on GitHub&nbsp;<ExternalIcon /></span>
						</a>
					{:else}
						<button type="button" class="hw-action-btn orange" disabled>
							<span>Open pre-filled file on GitHub&nbsp;<ExternalIcon /></span>
						</button>
					{/if}
				</div>
			</form>
		</article>

		<article class="choice-card mpc-panel">
			<p class="choice-kicker">Option 2</p>
			<h2>Update a project</h2>
			<p>
				Open a project page and press <strong>Edit on GitHub</strong> at the bottom. You can
				update descriptions, firmware support, screenshots, or download links in one pull request.
			</p>
			<div class="card-actions">
				<a class="hw-action-btn blue" href="{base}/">Find a project</a>
				<a class="hw-action-btn grey" href="{base}/makers/">Browse makers</a>
			</div>
		</article>
	</div>

	<article id="add-project" class="info-card mpc-panel">
		<h2>Pick a section to add a project</h2>
		<ol class="steps-strip">
			<li class="step-box">
				<span class="step-num" aria-hidden="true">1</span>
				<span>Pick a section — GitHub opens a pre-filled file.</span>
			</li>
			<li class="step-box">
				<span class="step-num" aria-hidden="true">2</span>
				<span>Change <code>your-id</code> in the file name and fill in the fields.</span>
			</li>
			<li class="step-box">
				<span class="step-num" aria-hidden="true">3</span>
				<span>Click <strong>Propose changes</strong>, then <strong>Create pull request</strong>.</span>
			</li>
		</ol>

		<div class="section-picker">
			{#each SECTIONS as section (section)}
				<a
					class="section-link"
					href={githubNewEntryUrl(section)}
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="section-name">
						<SectionIcon {section} />
						{sectionLabel(section)}
					</span>
					<span class="section-hint">{sectionExplainer(section)}</span>
				</a>
			{/each}
		</div>
	</article>

	<details class="info-card mpc-panel details-card">
		<summary><CaretIcon /><span>What goes in the file?</span></summary>
		<div class="details-body">
			<pre class="code-screen"><code>{exampleYaml}</code></pre>
			<p>
				Screenshots go in <code>data/&lt;section&gt;/&lt;id&gt;/screenshots/</code> (sorted by
				filename — <code>01-...</code> becomes the card image); optional <code>logo.*</code> beside
				the YAML. Keep images under 500&nbsp;KB. Full notes in
				<a
					href="https://github.com/2wenty2wo/samplemods/blob/main/CONTRIBUTING.md"
					target="_blank"
					rel="noopener noreferrer">CONTRIBUTING.md</a
				>.
			</p>
		</div>
	</details>

	<details class="info-card mpc-panel details-card">
		<summary><CaretIcon /><span>Prefer to work locally?</span></summary>
		<div class="details-body">
			<ol class="steps">
				<li>Fork <code>2wenty2wo/samplemods</code> on GitHub and clone your fork.</li>
				<li>Run <code>npm ci</code>.</li>
				<li>
					Create <code>data/&lt;section&gt;/&lt;your-id&gt;/&lt;type&gt;.yaml</code> (same fields as
					the starter file); put images in
					<code>data/&lt;section&gt;/&lt;your-id&gt;/screenshots/</code> (<code>logo.*</code>
					optional), ≤500&nbsp;KB each.
				</li>
				<li>Run <code>npm test</code> (validates your YAML, ids and media).</li>
				<li>
					Optional: <code>npm run dev</code> to see your project at
					<code>/&lt;section-singular&gt;/&lt;your-id&gt;/</code>.
				</li>
				<li>Commit on a branch, push to your fork, open a pull request to <code>main</code>.</li>
			</ol>
			<p>
				Don't edit bot-owned <code>data/github.json</code>, <code>data/readme/**</code>,
				<code>data/contributors.json</code>, or <code>data/watch.json</code> (see
				<a
					href="https://github.com/2wenty2wo/samplemods/blob/main/CONTRIBUTING.md"
					target="_blank"
					rel="noopener noreferrer">CONTRIBUTING.md</a
				>
				for the full protected list).
			</p>
		</div>
	</details>

	<p class="issue-fallback">
		Rather not edit a file? Open an issue and we'll add it for you (still needs a GitHub account;
		issues don't count as contributions).
		<a href={newEntryIssueUrl} target="_blank" rel="noopener noreferrer">Suggest a project</a>
		·
		<a href={changeEntryIssueUrl} target="_blank" rel="noopener noreferrer"
			>Fix or update a listing</a
		>
	</p>
</div>

<style>
	/* Same hero style as home/404: rays from the mascot, paper plane breaking out of the top. */
	.submit-screen {
		position: relative;
		padding-right: 400px;
	}

	.submit-screen > :not(.submit-rays, .submit-mascot-slot) {
		position: relative;
		z-index: 2;
	}

	.submit-rays {
		position: absolute;
		inset: 0;
		background: repeating-conic-gradient(from 0deg at calc(100% - 200px) 100%, #000 0deg 8deg, #17191f 8deg 16deg);
		border-radius: 7px;
		z-index: 1;
		pointer-events: none;
	}

	.submit-mascot-slot {
		position: absolute;
		z-index: 1;
		right: 10px;
		top: -34px;
		bottom: 0;
		width: 410px;
		overflow: hidden;
		pointer-events: none;
	}

	.submit-mascot-img {
		position: absolute;
		right: 10px;
		top: 0;
		height: 310px;
		width: auto;
		max-width: none;
		filter: drop-shadow(10px 10px 0 #090a0d);
	}

	/* Narrower: the box gets taller, so sit him inside it, vertically centred. */
	@media (max-width: 900px) {
		.submit-screen {
			padding-right: 210px;
		}

		.submit-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 103px) 50%, #000 0deg 8deg, #17191f 8deg 16deg);
		}

		.submit-mascot-slot {
			right: 8px;
			top: 0;
			width: 190px;
			overflow: visible;
		}

		.submit-mascot-img {
			right: 0;
			top: 50%;
			transform: translateY(-50%);
			height: auto;
			width: 190px;
		}
	}

	@media (max-width: 640px) {
		.submit-screen {
			padding-right: 162px;
		}

		.submit-rays {
			background-image: repeating-conic-gradient(from 0deg at calc(100% - 84px) 50%, #000 0deg 9deg, #17191f 9deg 18deg);
		}

		.submit-mascot-slot {
			width: 152px;
		}

		.submit-mascot-img {
			width: 152px;
			filter: drop-shadow(5px 5px 0 #090a0d);
		}
	}

	.info-grid {
		display: grid;
		gap: 1.25rem;
	}

	.choice-row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
		align-items: stretch;
	}

	.choice-card {
		padding: 1.25rem 1.35rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.choice-kicker {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.09em;
		color: var(--mpc-silkscreen-muted);
	}

	.choice-card h2,
	.info-card h2 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.15rem;
		color: var(--mpc-pad-text);
	}

	.choice-card p,
	.info-card p {
		margin: 0;
		color: #25272e;
		line-height: 1.55;
	}

	.choice-card .card-actions {
		margin-top: auto;
		padding-top: 0.45rem;
	}

	.repo-builder {
		display: grid;
		gap: 0.7rem;
		margin-top: 0.2rem;
	}

	.builder-field {
		display: grid;
		gap: 0.3rem;
	}

	.builder-label {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--mpc-silkscreen-muted);
	}

	.builder-input,
	.builder-select {
		width: 100%;
		min-height: var(--target-size, 2.75rem);
		padding: 0.5rem 0.7rem;
		font-family: var(--font-mono);
		font-size: 0.84rem;
		color: var(--mpc-pad-text);
		background: var(--mpc-body-light);
		border: 1.5px solid rgb(27 28 32 / 0.24);
		border-radius: 5px;
		box-sizing: border-box;
	}

	.builder-select {
		font-family: var(--font-sans, inherit);
		font-weight: 600;
		cursor: pointer;
	}

	.builder-input:focus-visible,
	.builder-select:focus-visible {
		outline: 2px solid var(--mpc-btn-orange);
		outline-offset: 1px;
		border-color: var(--mpc-btn-orange);
	}

	.builder-input.is-invalid {
		border-color: #b42318;
	}

	.choice-card p.builder-error {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.4;
		color: #b42318;
		font-weight: 600;
	}

	.choice-card p.builder-hint {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--mpc-silkscreen-muted);
	}

	.repo-builder .hw-action-btn:disabled {
		opacity: 0.48;
		cursor: not-allowed;
		pointer-events: none;
	}

	.card-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.info-card {
		padding: 1.25rem 1.35rem;
		display: grid;
		gap: 0.75rem;
	}

	.info-card a:not(.hw-action-btn):not(.section-link) {
		color: var(--mpc-silkscreen);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.info-card a:not(.hw-action-btn):not(.section-link):hover {
		color: #000;
		text-decoration: none;
	}

	.steps-strip {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.step-box {
		background: var(--mpc-body-light);
		border: 1px solid rgb(27 28 32 / 0.16);
		border-radius: 5px;
		padding: 0.55rem 0.72rem;
		font-size: 0.82rem;
		line-height: 1.38;
		color: #25272e;
		display: flex;
		gap: 0.5rem;
		align-items: baseline;
	}

	.step-num {
		font-family: var(--font-mono);
		font-weight: 800;
		font-size: 0.72rem;
		background: var(--mpc-bezel-black);
		color: var(--mpc-screen-yellow);
		padding: 0.1rem 0.4rem;
		border-radius: 3px;
		flex-shrink: 0;
	}

	.section-picker {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.section-link {
		display: grid;
		gap: 0.2rem;
		padding: 0.78rem 0.95rem;
		background: var(--mpc-screen-bg);
		border: 2px solid #252934;
		border-radius: 6px;
		text-decoration: none;
		color: inherit;
		transition: border-color 120ms ease;
	}

	.section-link:hover {
		border-color: var(--mpc-btn-orange);
	}

	.section-name {
		display: inline-flex;
		align-items: center;
		gap: 0.42em;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.95rem;
		color: var(--mpc-screen-white);
	}

	.section-hint {
		font-size: 0.82rem;
		line-height: 1.4;
		color: var(--mpc-screen-text);
	}

	.steps {
		margin: 0;
		padding-left: 1.25rem;
		display: grid;
		gap: 0.35rem;
		color: #25272e;
	}

	.details-card {
		padding: 0;
	}

	.details-card summary {
		cursor: pointer;
		list-style: none;
		padding: 1.05rem 1.25rem;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1rem;
		display: flex;
		align-items: flex-start;
		gap: 0.34rem;
		color: var(--mpc-pad-text);
	}

	.details-card summary::-webkit-details-marker {
		display: none;
	}

	.details-card summary :global(.caret-icon) {
		width: 0.81rem;
		height: 0.81rem;
		margin-top: 0.32rem;
		color: var(--mpc-silkscreen-muted);
		flex-shrink: 0;
	}

	.details-card[open] summary :global(.caret-icon) {
		transform: rotate(90deg);
	}

	.details-body {
		display: grid;
		gap: 0.7rem;
		padding: 0 1.25rem 1.25rem;
	}

	.details-body p {
		margin: 0;
		color: #25272e;
		overflow-wrap: anywhere;
	}

	.code-screen {
		margin: 0;
		padding: 0.85rem 1rem;
		background: var(--mpc-screen-bg);
		color: var(--mpc-screen-yellow);
		border: 2px solid #252934;
		border-radius: 6px;
		font-family: var(--font-mono);
		font-size: 0.82rem;
		overflow-x: auto;
	}

	.issue-fallback {
		margin: 0.15rem 0 0.5rem;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--mpc-silkscreen-muted);
	}

	.issue-fallback a {
		color: var(--mpc-silkscreen);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.16em;
	}

	.issue-fallback a:hover {
		color: #000;
		text-decoration: none;
	}

	@media (max-width: 720px) {
		.choice-row,
		.steps-strip,
		.section-picker {
			grid-template-columns: 1fr;
		}

		.choice-card,
		.info-card {
			padding: 1rem 1.05rem;
		}

		.details-card {
			padding: 0;
		}
	}
</style>
