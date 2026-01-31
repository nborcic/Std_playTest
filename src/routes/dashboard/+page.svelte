<script lang="ts">
	import type { PanelDetails } from './config';
	import { getAllAvailablePanels, getPanelById } from './config';
	import { validatePanelList } from '../panelList/Listconfig';
	import { getPanelComponent } from './panelRouter';
	import type { Component } from 'svelte';

	const availablePanels = getAllAvailablePanels();
	let activePanelIds = $state<string[]>([]);
	let panelComponents = $state<Record<string, Component>>({});
	let containerRef: HTMLDivElement;

	function togglePanel(panelId: string) {
		if (activePanelIds.includes(panelId)) {
			activePanelIds = activePanelIds.filter(id => id !== panelId);
			const { [panelId]: _, ...rest } = panelComponents;
			panelComponents = rest;
		} else {
			activePanelIds = [...activePanelIds, panelId];
			
			const panel = getPanelById(panelId);
			if (panel) {
				getPanelComponent(panel.panelTypeId).then(component => {
					if (component) {
						panelComponents = { ...panelComponents, [panelId]: component };
					}
				});
			}
		}
	}


	$effect(() => {
		const activePanels = activePanelIds
			.map(id => getPanelById(id))
			.filter((p): p is PanelDetails => p !== undefined);
		if (activePanels.length > 0) {
			validatePanelList(activePanels);
		}
	});
</script>

<main class="flex h-full w-full items-center justify-center bg-gray-100 pt-10">
	<div
		bind:this={containerRef}
		class="flex h-[80vh] w-[80vw] flex-col items-start justify-start rounded-xl bg-gray-200 shadow-2xl overflow-hidden"
	>
		<!-- Header with Panel Toggle Buttons -->
		<div class="flex h-20 w-full flex-col border-b border-gray-400 bg-gray-300 px-4 py-2">
			<h1 class="mb-2 text-2xl font-bold text-gray-800">Dashboard</h1>
			<div class="flex flex-wrap gap-2">
				{#each availablePanels as panel}
					<button
						onclick={() => togglePanel(panel.id)}
						class="rounded px-3 py-1 text-sm font-medium transition-colors {activePanelIds.includes(panel.id)
							? 'bg-blue-500 text-white'
							: 'bg-gray-400 text-gray-800 hover:bg-gray-500'}"
					>
						{panel.meta.title}
					</button>
				{/each}
			</div>
		</div>

		<!-- Panel Container -->
		<div class="h-full w-full flex-1 overflow-auto p-2">
			{#if activePanelIds.length === 0}
				<div class="flex h-full w-full items-center justify-center text-gray-500">
					<p>No panels selected. Click a button above to add a panel.</p>
				</div>
			{:else if activePanelIds.length === 1}
				<!-- Single panel: fullscreen -->
				{@const panelId = activePanelIds[0]}
				{@const Component = panelComponents[panelId]}
				{#if Component}
					<div class="h-full w-full rounded-lg border border-gray-300 bg-white shadow-md overflow-hidden">
						<Component />
					</div>
				{/if}
			{:else if activePanelIds.length === 2}
				<!-- Two panels: side by side -->
				<div class="flex h-full w-full gap-2">
					{#each activePanelIds as panelId}
						{@const Component = panelComponents[panelId]}
						{#if Component}
							<div class="flex-1 rounded-lg border border-gray-300 bg-white shadow-md overflow-hidden">
								<Component />
							</div>
						{/if}
					{/each}
				</div>
			{:else}
				<!-- Three or more panels: flex layout with wrapping -->
				<div class="flex h-full w-full flex-wrap gap-2">
					{#each activePanelIds as panelId}
						{@const Component = panelComponents[panelId]}
						{#if Component}
							<div class="min-w-[calc(33.333%-0.5rem)] flex-1 rounded-lg border border-gray-300 bg-white shadow-md overflow-hidden">
								<Component />
							</div>
						{/if}
					{/each}
				</div>
			{/if}
		</div>
	</div>
</main>
