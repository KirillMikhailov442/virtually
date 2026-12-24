import { clearAccessToken, getAccessToken, notifySessionExpired, setAccessToken } from './model';
import { HttpClient } from '@virtually/http';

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
