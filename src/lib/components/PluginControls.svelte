<script>
	let { controls } = $props();
</script>

{#if controls?.length}
	<section class="detail-section" id="controls" aria-labelledby="controls-title">
		<h2 class="silk-heading" id="controls-title">Controls</h2>
		{#each controls as plugin}
			<div class="mpc-panel">
				<table class="mpc-tray" aria-label={controls.length === 1 ? 'Knob assignments' : undefined}>
					{#if controls.length > 1}
						<caption>{plugin.name}</caption>
					{/if}
					<thead>
						<tr><th scope="col">Knob</th><th scope="col">Normal</th><th scope="col">Shift</th></tr>
					</thead>
					<tbody>
						{#each { length: Math.max(plugin.knobs.length, plugin.shiftKnobs.length) } as _, i}
							<tr>
								<th scope="row"><span>{i + 1}</span></th>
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
	.mpc-panel { min-width: 0; padding: 0.5rem; overflow-wrap: anywhere; }
	table { width: 100%; table-layout: fixed; border-spacing: 0; text-align: left; }
	caption { padding: 0.2rem 0.4rem 0.6rem; text-align: left; font-weight: 700; }
	th, td { padding: 0.55rem clamp(0.55rem, 2vw, 1rem); }
	thead { background: var(--mpc-controls-head-bg); color: var(--mpc-screen-text); }
	thead th { font: 700 0.75rem var(--font-display); letter-spacing: 0.08em; text-transform: uppercase; }
	thead th:last-child { color: var(--mpc-btn-orange); }
	th:first-child { width: 4rem; text-align: center; padding-inline: 0.25rem; }
	tbody th span {
		display: inline-grid;
		place-items: center;
		width: 1.65rem;
		height: 1.65rem;
		border-radius: 50%;
		background: var(--mpc-controls-knob-bg);
		color: var(--mpc-screen-text);
		font: 700 0.82rem var(--font-screen);
	}
	td { font-weight: 600; border-left: 1px solid var(--mpc-body-recess); }
	tbody tr + tr > * { border-top: 1px solid var(--mpc-body-recess); }
	h3 { padding-top: 0.75rem; }
	ul { margin: 0.25rem 0 0; padding-left: 1.25rem; }
</style>