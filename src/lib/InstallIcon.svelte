<!-- Phosphor Icons, fill style. Copyright (c) 2023 Phosphor Icons. MIT; see THIRD_PARTY_NOTICES.md. -->
<!-- Source (https://github.com/phosphor-icons/core/tree/main/assets/fill):
  desktop:  desktop-fill.svg (blob 399d54826a00fb6997eb86c04a3ce40c064002c4)
-->
<!-- sd-card is an original Sample Mods drawing, not Phosphor. -->
<script>
	/** @type {Record<string, string>} */
	const PATHS = {
		'sd-card':
			'M60,24H156a8,8,0,0,1,5.66,2.34l48,48A8,8,0,0,1,212,80V216a16,16,0,0,1,-16,16H60a16,16,0,0,1,-16,-16V158L60,154V116L44,112V40A16,16,0,0,1,60,24ZM74,50A6,6,0,0,0,68,56V96A6,6,0,0,0,74,102H80A6,6,0,0,0,86,96V56A6,6,0,0,0,80,50ZM106,50A6,6,0,0,0,100,56V96A6,6,0,0,0,106,102H112A6,6,0,0,0,118,96V56A6,6,0,0,0,112,50ZM138,50A6,6,0,0,0,132,56V96A6,6,0,0,0,138,102H144A6,6,0,0,0,150,96V56A6,6,0,0,0,144,50Z',
		desktop:
			'M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm0,144H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z'
	};

	/** @type {{ install: string | null | undefined }} */
	let { install } = $props();
	const d = $derived(install ? PATHS[install] : undefined);
</script>

{#if d}
	<svg
		class="install-icon"
		width="1em"
		height="1em"
		viewBox="0 0 256 256"
		fill="currentColor"
		aria-hidden="true"
		focusable="false"
	>
		<path {d} />
	</svg>
{/if}

<style>
	.install-icon {
		display: inline-block;
		width: 1.15em;
		height: 1.15em;
		flex-shrink: 0;
	}
</style>
