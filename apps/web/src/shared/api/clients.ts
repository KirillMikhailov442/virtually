import { HttpClient } from './http-client';
import { clearAccessToken, getAccessToken, notifySessionExpired, setAccessToken } from './model';

export const virtuallyClient = new HttpClient({
  baseURL: '/api',
  withCredentials: true,
  refreshPath: '/v1/auth/refresh-update',
  getAccessToken,
  onTokenRefreshed: setAccessToken,
  onSessionExpired: () => {
    clearAccessToken();
    notifySessionExpired();
  },
});
