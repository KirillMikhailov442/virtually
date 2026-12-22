export const registerServiceWorker = () => {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) {
    return;
  }

  const scope = import.meta.env.BASE_URL;

  navigator.serviceWorker.register(`${scope}sw.js`, { scope, updateViaCache: 'none' }).catch((error: unknown) => {
    console.warn('Virtually service worker registration failed', error);
  });
};
