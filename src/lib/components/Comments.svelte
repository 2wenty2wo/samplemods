<script>
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	import { GISCUS, GISCUS_SCRIPT_SRC, giscusScriptAttributes } from '$lib/giscus.js';

	/** @type {{
	 *   pathname: string,
	 *   repo?: string | null,
	 *   config?: typeof GISCUS
	 * }} */
	let { pathname, repo = null, config = GISCUS } = $props();

	const attrs = $derived(giscusScriptAttributes(config));

	/**
	 * Inject Giscus's own script tag directly into the mount container (no wrapper library).
	 * @param {HTMLElement} node
	 * @param {Record<string, string>} scriptAttrs
	 */
	function mountGiscus(node, scriptAttrs) {
		const script = document.createElement('script');
		script.src = GISCUS_SCRIPT_SRC;
		script.async = true;
		script.crossOrigin = 'anonymous';
		for (const [key, value] of Object.entries(scriptAttrs)) {
			script.setAttribute(key, value);
		}
		node.appendChild(script);
		return {
			destroy() {
				node.replaceChildren();
			}
		};
	}
</script>

{#if attrs}
	<section class="mpc-panel comments-panel" aria-labelledby="comments-heading">
		<div class="comments-head">
			<h2 id="comments-heading" class="silk-heading comments-title">Comments</h2>
		</div>
		<p class="comments-hint">
			{#if repo}
				Bugs in this mod belong on
				<a href="https://github.com/{repo}/issues" target="_blank" rel="noopener noreferrer">
					{repo} issues&nbsp;<ExternalIcon />
				</a>. Use comments below for tips, questions and discussion.
			{:else}
				Bugs in a mod belong on that mod's own repo. Use comments below for tips, questions and discussion.
			{/if}
		</p>
		{#key pathname}
			<div class="giscus-mount" use:mountGiscus={attrs}></div>
		{/key}
	</section>
{/if}

<style>
	.comments-panel {
		padding: 1.05rem 1.2rem;
		display: grid;
		gap: 0.75rem;
		min-width: 0;
	}

	.comments-head {
		padding-bottom: 0.5rem;
		border-bottom: 1px solid rgb(27 28 32 / 0.14);
	}

	.comments-title {
		margin: 0;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.09em;
		color: var(--mpc-silkscreen-muted);
	}

	.comments-hint {
		margin: 0;
		font-size: 0.84rem;
		line-height: 1.45;
		color: var(--mpc-silkscreen-muted);
	}

	.comments-hint a {
		color: var(--mpc-silkscreen);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.comments-hint a:hover {
		color: var(--mpc-accent-red);
	}

	.giscus-mount {
		min-width: 0;
		border-radius: 5px;
		background: var(--mpc-body-light);
		padding: 0.85rem;
		border: 1px solid rgb(27 28 32 / 0.14);
	}

	.giscus-mount :global(.giscus),
	.giscus-mount :global(.giscus-frame) {
		width: 100%;
		max-width: 100%;
	}

	@media (max-width: 640px) {
		.comments-panel {
			padding: 0.85rem 0.9rem;
		}

		.giscus-mount {
			padding: 0.6rem;
		}
	}
</style>
