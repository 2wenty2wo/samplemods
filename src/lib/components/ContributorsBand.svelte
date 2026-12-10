<script>
	import { base } from '$app/paths';
	import ExternalIcon from '$lib/ExternalIcon.svelte';
	/** @type {{
	 *   contributors: Array<{ login: string, html_url: string, avatar_url: string, contributions: number }>,
	 *   contributorPeopleLabel: string
	 * }} */
	let { contributors, contributorPeopleLabel } = $props();

	/** @param {string} url */
	function avatarSrc(url) {
		try {
			const parsed = new URL(url);
			parsed.searchParams.set('s', '64');
			return parsed.toString();
		} catch {
			return url;
		}
	}
</script>

<section class="hw-band contributors-band" aria-label="Contributors">
	<img class="contributors-mascot" src="{base}/mascots/heart.svg" alt="" width="1047" height="1199" />
	<div class="hw-band-inner">
		<div class="hw-band-head">
			<h2 class="silk-heading hw-band-title">Contributors</h2>
			<p class="hw-band-sub">
				{contributorPeopleLabel} ·
				<a
					href="https://github.com/2wenty2wo/samplemods/graphs/contributors"
					target="_blank"
					rel="noopener noreferrer"
				>
					on GitHub&nbsp;<ExternalIcon />
				</a>
			</p>
		</div>
		<ul class="contributor-list">
			{#each contributors as person (person.login)}
				<li>
					<a
						class="hw-band-chip contributor-chip"
						href={person.html_url}
						target="_blank"
						rel="noopener noreferrer"
						title="{person.contributions} commit{person.contributions === 1 ? '' : 's'}"
					>
						<img
							class="contributor-avatar"
							src={avatarSrc(person.avatar_url)}
							alt=""
							loading="lazy"
						/>
						<span class="contributor-login">{person.login}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.contributors-band {
		position: relative;
		margin-top: 4.5rem;
		margin-bottom: 2.75rem;
	}

	.contributors-band .hw-band-inner {
		position: relative;
		z-index: 1;
	}

	/* Peeks over the band from behind it. */
	.contributors-mascot {
		position: absolute;
		z-index: 0;
		right: 70px;
		bottom: calc(100% - 62px);
		height: 175px;
		width: auto;
		max-width: none;
		pointer-events: none;
	}

	.contributor-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.contributor-avatar {
		width: 28px;
		height: 28px;
		border-radius: 4px;
		background: #1a1d24;
		border: 1px solid #2a2e38;
		display: block;
	}

	.contributor-login {
		font-family: var(--font-mono);
		letter-spacing: 0.02em;
	}

	@media (max-width: 640px) {
		.contributors-band {
			margin-top: 4.5rem;
			margin-bottom: 2rem;
		}
	}
</style>
