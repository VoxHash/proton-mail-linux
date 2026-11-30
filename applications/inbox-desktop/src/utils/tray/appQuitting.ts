let appQuitting = false;

export const isAppQuitting = (): boolean => appQuitting;

export const setAppQuitting = (quitting = true): void => {
    appQuitting = quitting;
};
