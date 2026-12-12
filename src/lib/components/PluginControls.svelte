<script>
	let { controls } = $props();
</script>

{#if controls?.length}
	<section class="detail-section" id="controls" aria-labelledby="controls-title">
		<h2 class="silk-heading" id="controls-title">Controls</h2>
		{#each controls as plugin}
			<div class="mpc-panel">
				<table class="mpc-tray">
					<caption>
						<strong>{plugin.name}</strong> · {plugin.version} · {plugin.architectures.join(', ')}
					</caption>
					<thead>
						<tr><th scope="col">Knob</th><th scope="col">Normal</th><th scope="col">Shift</th></tr>
					</thead>
					<tbody>
						{#each { length: Math.max(plugin.knobs.length, plugin.shiftKnobs.length) } as _, i}
							<tr>
								<th scope="row">{i + 1}</th>
								<td>{plugin.knobs[i] ?? 'Unassigned'}</td>
								<td>{plugin.shiftKnobs[i] ?? 'Unassigned'}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				{#if plugin.changes.length}
					<h3 class="silk-heading">Changes</h3>
					<ul>
						{#each plugin.changes as change}<li>{change}</li>{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</section>
{/if}

<style>
	.mpc-panel { min-width: 0; padding: 0.85rem; overflow-wrap: anywhere; }
	table { width: 100%; table-layout: fixed; text-align: left; }
	caption { text-align: left; padding-bottom: 0.5rem; }
	th, td { padding: 0.25rem; }
	th:first-child { width: 3.5rem; text-align: center; }
	tbody tr > * { border-top: 1px solid var(--mpc-body-recess); }
	h3 { padding-top: 0.75rem; }
	ul { margin: 0.25rem 0 0; padding-left: 1.25rem; }
</style>