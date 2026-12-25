import type { IConfirmEmailRequest, IConfirmEmailResponse, IUpdateUserRequest, IUserResponse } from '../types';

import { virtuallyClient } from '@shared/api';

export const meFetch = async (signal?: AbortSignal): Promise<IUserResponse> => {
  const response = await virtuallyClient.get<IUserResponse>('/v1/users/me', { signal });

  return response.data;
};

export const updateMeFetch = async (request: IUpdateUserRequest, signal?: AbortSignal): Promise<IUserResponse> => {
  const response = await virtuallyClient.patch<IUserResponse, IUpdateUserRequest>('/v1/users/me', request, { signal });

  return response.data;
};

export const resendEmailConfirmationFetch = async (signal?: AbortSignal): Promise<void> => {
  await virtuallyClient.post('/v1/users/me/email-confirmation/resend', undefined, { signal });
};

export const confirmEmailFetch = async (
  request: IConfirmEmailRequest,
  signal?: AbortSignal,
): Promise<IConfirmEmailResponse> => {
  const response = await virtuallyClient.post<IConfirmEmailResponse, IConfirmEmailRequest>(
    '/v1/users/email-confirmations',
    request,
    { signal, requiresAuth: false },
  );

  return response.data;
};
