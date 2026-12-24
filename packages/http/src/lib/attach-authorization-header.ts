import type { InternalAxiosRequestConfig } from 'axios';

export const createAuthorizationHeaderInterceptor =
  (getAccessToken: () => string | null) =>
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    if (config.requiresAuth === false) {
      return config;
    }

    const accessToken = getAccessToken();

    if (accessToken !== null) {
      config.headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return config;
  };
