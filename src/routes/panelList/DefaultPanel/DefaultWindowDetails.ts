import type { PanelDetails } from "../../dashboard/config";

export const DefaultWindowDetails: PanelDetails = {
    id: 'win-default-002',
    panelTypeId: 'win-default-001',
    rect: {
        x: 0,
        y: 0,
        w: 100,
        h: 100,
    },
    z: 0,
    state: 'docked',
    meta: {
        title: 'Default Window',
        description: 'Default Window',
        icon: 'ChartBarIncreasing',
        color: '',
        backgroundColor: '',
        borderColor: '',
        borderRadius: 8,
        mode: 'docked',
    },
}