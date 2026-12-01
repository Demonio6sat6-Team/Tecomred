const PRODUCTION_API_URL = 'https://fabulous-respect-production-3f3da5e2.up.railway.app/api';

function getApiUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();
  if (!configuredUrl) return import.meta.env.PROD ? PRODUCTION_API_URL : '/api';

  try {
    const url = new URL(configuredUrl);
    const path = url.pathname.replace(/\/+$/, '');
    if (
      !url.host ||
      path !== '/api' ||
      url.search ||
      url.hash ||
      (import.meta.env.PROD && url.protocol !== 'https:')
    ) {
      throw new Error('VITE_API_URL must be a complete API URL ending in /api.');
    }
    return `${url.origin}/api`;
  } catch {
    if (!import.meta.env.PROD) {
      throw new Error('VITE_API_URL must be a complete API URL ending in /api.');
    }
    console.error('Invalid VITE_API_URL; using the configured production API.');
    return PRODUCTION_API_URL;
  }
}

export const API_URL = getApiUrl();
