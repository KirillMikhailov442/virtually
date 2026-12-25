import { ROOMS_PAGE_SIZE } from '../model/room.const';
import type { IRoomsPage, IRoomsQuery } from '../types';

import { virtuallyClient } from '@shared/api';

export const roomsFetch = async (query: IRoomsQuery, page: number, signal?: AbortSignal): Promise<IRoomsPage> => {
  const response = await virtuallyClient.get<IRoomsPage>('/v1/rooms/me', {
    params: {
      page,
      pageSize: ROOMS_PAGE_SIZE,
      search: query.search,
      status: query.status,
    },
    signal,
  });

  return response.data;
};

export const startRoomFetch = async (roomId: string): Promise<void> => {
  await virtuallyClient.post(`/v1/rooms/${roomId}/start`);
};

export const endRoomFetch = async (roomId: string): Promise<void> => {
  await virtuallyClient.post(`/v1/rooms/${roomId}/end`);
};
