<script>
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	/** @type {{ editOnGithubUrl: string, reportProblemUrl: string }} */
	let { editOnGithubUrl, reportProblemUrl } = $props();
</script>

<section class="hw-band suggest-edit-bar" aria-labelledby="suggest-edit-heading">
	<div class="hw-band-inner">
		<div class="hw-band-head">
			<h2 id="suggest-edit-heading" class="silk-heading hw-band-title">
				Something wrong or missing?
			</h2>
		</div>
		<div class="suggest-edit-body">
			<p class="suggest-edit-copy">
				Suggest an edit on GitHub — accepted changes credit you as a contributor.
			</p>
			<div class="suggest-edit-actions">
				<a
					class="hw-action-btn blue"
					href={editOnGithubUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<!-- pencil-simple (fill) from Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://github.com/phosphor-icons/core/blob/main/LICENSE -->
					<svg
						class="action-icon"
						viewBox="0 0 256 256"
						width="1em"
						height="1em"
						fill="currentColor"
						aria-hidden="true"
						focusable="false"
					>
						<path
							d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"
						/>
					</svg>
					<span>Edit on GitHub&nbsp;<ExternalIcon /></span>
				</a>
				<a
					class="hw-action-btn grey"
					href={reportProblemUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<!-- flag (fill) from Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://github.com/phosphor-icons/core/blob/main/LICENSE -->
					<svg
						class="action-icon"
						viewBox="0 0 256 256"
						width="1em"
						height="1em"
						fill="currentColor"
						aria-hidden="true"
						focusable="false"
					>
						<path
							d="M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z"
						/>
					</svg>
					<span>Report a problem&nbsp;<ExternalIcon /></span>
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.suggest-edit-bar {
		width: 100%;
		max-width: 72ch;
		margin: 0;
	}

	.suggest-edit-body {
		display: grid;
		gap: 0.75rem;
	}

	.suggest-edit-copy {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--mpc-pad-text);
	}

	.suggest-edit-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
	}

	.suggest-edit-actions .hw-action-btn {
		min-block-size: var(--target-size);
	}

	.action-icon {
		width: 0.95rem;
		height: 0.95rem;
		flex-shrink: 0;
	}

	@media (max-width: 960px) {
		.suggest-edit-bar {
			max-width: 100%;
		}
	}
</style>
