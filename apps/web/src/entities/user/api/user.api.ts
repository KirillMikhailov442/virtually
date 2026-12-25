import type { IUserResponse } from '../types';

import { virtuallyClient } from '@shared/api';

export const meFetch = async (signal?: AbortSignal): Promise<IUserResponse> => {
  const response = await virtuallyClient.get<IUserResponse>('/v1/users/me', { signal });

  return response.data;
};

export const resendEmailConfirmationFetch = async (signal?: AbortSignal): Promise<void> => {
  await virtuallyClient.post('/v1/users/me/email-confirmation/resend', undefined, { signal });
};
