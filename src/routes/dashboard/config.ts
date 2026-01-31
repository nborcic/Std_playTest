import { DefaultWindowDetails } from "../panelList/DefaultPanel/DefaultWindowDetails";
import { SystemStatsDetails } from "../panelList/SystemStats/details";
import { TableWindowDetails } from "../panelList/TableWindow/details";

export type PanelDetails = {
    id: string,
    panelTypeId: string,
    rect: { x: number, y: number, w: number, h: number },
    z: number,
    state: 'docked' | 'floating',
    meta: {
        title: string,
        description: string,
        icon: string,
        color: string,
        backgroundColor: string,
        borderColor: string,
        borderRadius: number,
        mode: 'docked' | 'floating',
    },
}

export const getCurrentPanelLayout = () => {
    return ['win-default-002']
}

// Panel registry - maps panel IDs to their details
export const panelRegistry: Record<string, PanelDetails> = {
    'win-default-002': DefaultWindowDetails,
    'win-001': SystemStatsDetails,
    'win-003': TableWindowDetails,
};

// Get panel details by ID
export const getPanelById = (id: string): PanelDetails | undefined => {
    return panelRegistry[id];
};

// Get all available panels
export const getAllAvailablePanels = (): PanelDetails[] => {
    return Object.values(panelRegistry);
};

export type LayoutConfig = {
    layoutName: string;
    panels: PanelDetails[];
};
export function loadLayoutFromJSON(json: string): PanelDetails[] {
    const config: LayoutConfig = JSON.parse(json);
    return config.panels;
}

export function saveLayoutToJSON(panels: PanelDetails[]): string {
    const config: LayoutConfig = {
        layoutName: "Current Layout",
        panels: panels
    };
    return JSON.stringify(config, null, 2);
}