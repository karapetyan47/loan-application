export const Envs = {
  serverUrl: (() => {
    if (typeof import.meta.env.VITE_APP_SERVER_URL === 'string') {
      return import.meta.env.VITE_APP_SERVER_URL;
    }
    throw new Error('VITE_APP_SERVER_URL is not defined');
  })(),
  cacheName: (() => {
    if (typeof import.meta.env.VITE_CACHE_NAME === 'string') {
      return import.meta.env.VITE_CACHE_NAME;
    }
    throw new Error('VITE_CACHE_NAME is not defined');
  })(),
};
