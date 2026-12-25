import { MY_SESSIONS_PAGE_SIZE } from '../model/my-sessions.const';
import type { ISessionsPage } from '../types';

import { virtuallyClient } from '@shared/api';

export const mySessionsFetch = async (page: number, signal?: AbortSignal): Promise<ISessionsPage> => {
  const response = await virtuallyClient.get<ISessionsPage>('/v1/sessions/me', {
    params: {
      page,
      pageSize: MY_SESSIONS_PAGE_SIZE,
    },
    signal,
  });

  return response.data;
};

export const revokeMySessionFetch = async (sessionId: string, signal?: AbortSignal): Promise<void> => {
  await virtuallyClient.delete(`/v1/sessions/${sessionId}`, { signal });
};
