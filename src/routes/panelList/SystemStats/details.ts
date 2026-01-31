import type { PanelDetails } from '../../dashboard/config';

export const SystemStatsDetails: PanelDetails = {
    id: 'win-001',
    panelTypeId: 'win-stats-001',
    rect: {
        x: 2,
        y: 5,
        w: 35,
        h: 40,
    },
    z: 5,
    state: 'docked',
    meta: {
        title: 'System Overview',
        description: 'View system overview',
        icon: 'ChartBarIncreasing',
        color: '',
        backgroundColor: '',
        borderColor: '',
        borderRadius: 8,
        mode: 'docked',
    },
};