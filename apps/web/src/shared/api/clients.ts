import { HttpClient } from './http-client';

export const virtuallyClient = new HttpClient({
  baseURL: '/api',
  withCredentials: true,
});
