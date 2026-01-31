import type { Component } from 'svelte';
import type { PanelDetails } from './config';

export async function getPanelComponent(panelTypeId: string): Promise<Component | null> {
    const componentMap: Record<string, () => Promise<any>> = {
        'win-default-001': () => import('../panelList/DefaultPanel/+page.svelte'),
        'win-stats-001': () => import('../panelList/SystemStats/+page.svelte'),
        'win-table-001': () => import('../panelList/TableWindow/+page.svelte'),
    };
    
    const loader = componentMap[panelTypeId];
    if (!loader) {
        console.error(`Unknown panel type: ${panelTypeId}`);
        return null;
    }
    
    try {
        const module = await loader();
        return module.default;
    } catch (error) {
        console.error(`Failed to load panel component for ${panelTypeId}:`, error);
        return null;
    }
}
