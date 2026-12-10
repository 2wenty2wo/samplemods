<script>
	import SectionIcon from '$lib/SectionIcon.svelte';
	import { sectionGlow, sectionSingularLabel } from '$lib/categories.js';

	/** @type {{ section: string, id?: string, class?: string }} */
	let { section, id = undefined, class: className = '' } = $props();
</script>

<span
	{id}
	class={className ? `chip chip-category ${className}` : 'chip chip-category'}
	style="--pad-glow: {sectionGlow(section)}"
>
	<SectionIcon {section} />
	{sectionSingularLabel(section)}
</span>
