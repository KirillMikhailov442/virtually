let sessionExpiredHandler: (() => void) | undefined;

export const setSessionExpiredHandler = (handler: () => void): void => {
  sessionExpiredHandler = handler;
};

export const notifySessionExpired = (): void => {
  sessionExpiredHandler?.();
};
