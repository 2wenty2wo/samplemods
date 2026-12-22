<script>
	import { sectionSingularLabel } from '#lib/categories.js';

	let { project, children = undefined } = $props();
</script>

<span class="splash-fallback">
	<span class="splash-topbar">
		<span class="splash-cat" aria-hidden="true">{sectionSingularLabel(project.section)}</span>
		{@render children?.()}
	</span>
	<span class="splash-title" aria-hidden="true">{project.name}</span>
	<span class="splash-footer" aria-hidden="true">
		<span class="splash-bar"></span>
		<span class="splash-author">{project.author}</span>
	</span>
</span>
