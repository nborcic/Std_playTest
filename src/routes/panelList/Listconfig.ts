import type { PanelDetails } from "../dashboard/config";

export const validatePanel = (panel: PanelDetails) => {
    if (!panel.id) {
        throw new Error('Panel ID is required');
    }
    if (!panel.panelTypeId) {
        throw new Error('Panel Type ID is required');
    }
    if (!panel.rect) {
        throw new Error('Panel Rect is required');
    }

    if (!panel.state) {
        throw new Error('Panel State is required');
    }
    if (!panel.meta) {
        throw new Error('Panel Meta is required');
    }
}



export const checkInvalidOrNotSuitableValues = (panel: PanelDetails) => {
    if (isNaN(panel.rect.x)) {
        throw new Error('Panel X is NaN');
    }
    if (isNaN(panel.rect.y)) {
        throw new Error('Panel Y is NaN');
    }
    if (isNaN(panel.rect.w)) {
        throw new Error('Panel Width is NaN');
    }
    if (isNaN(panel.rect.h)) {
        throw new Error('Panel Height is NaN');
    }
    if (panel.rect.x < 0) {
        throw new Error('Panel X is negative');
    }
    if (panel.rect.y < 0) {
        throw new Error('Panel Y is negative');
    }
    if (panel.rect.w < 0) {
        throw new Error('Panel Width is negative');
    }
    if (panel.rect.h < 0) {
        throw new Error('Panel Height is negative');
    }
    if (panel.rect.x + panel.rect.w > 100) {
        throw new Error('Panel X + Width is greater than 100');
    }
    if (panel.rect.y + panel.rect.h > 100) {
        throw new Error('Panel Y + Height is greater than 100');
    }
    if (panel.rect.x + panel.rect.w < 0) {
        throw new Error('Panel X + Width is less than 0');
    }
    if (panel.rect.y + panel.rect.h < 0) {
        throw new Error('Panel Y + Height is less than 0');
    }
}

export const validatePanelList = (panelList: PanelDetails[]) => {
    panelList.forEach(validatePanel);
    panelList.forEach(checkInvalidOrNotSuitableValues);
}

