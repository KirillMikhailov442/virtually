import type { IAuthTokens, ILoginRequest, IRegisterRequest, IRegisterResponse } from '../types';

import { virtuallyClient } from '@shared/api';

export const loginFetch = async (request: ILoginRequest, signal?: AbortSignal): Promise<IAuthTokens> => {
  const response = await virtuallyClient.post<IAuthTokens, ILoginRequest>('/v1/auth/login', request, {
    signal,
    requiresAuth: false,
  });

  return response.data;
};

export const registerFetch = async (request: IRegisterRequest, signal?: AbortSignal): Promise<IRegisterResponse> => {
  const response = await virtuallyClient.post<IRegisterResponse, IRegisterRequest>('/v1/users', request, {
    signal,
    requiresAuth: false,
  });

  return response.data;
};

export const logoutFetch = async (signal?: AbortSignal): Promise<void> => {
  await virtuallyClient.post('/v1/auth/logout', undefined, { signal });
};

export const logoutAllFetch = async (signal?: AbortSignal): Promise<void> => {
  await virtuallyClient.post('/v1/auth/logout-all', undefined, { signal });
};

export const refreshSessionFetch = async (signal?: AbortSignal): Promise<IAuthTokens> => {
  const response = await virtuallyClient.post<IAuthTokens>('/v1/auth/refresh-update', undefined, {
    signal,
    requiresAuth: false,
  });

  return response.data;
};
