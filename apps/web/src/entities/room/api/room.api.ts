import { ROOM_PARTICIPANTS_PAGE_SIZE, ROOMS_PAGE_SIZE } from '../model';
import type { ICreateRoomRequest, IRoom, IRoomParticipantsPage, IRoomsPage, IRoomsQuery } from '../types';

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

export const createRoomFetch = async (request: ICreateRoomRequest, signal?: AbortSignal): Promise<IRoom> => {
  const response = await virtuallyClient.post<IRoom, ICreateRoomRequest>('/v1/rooms', request, { signal });

  return response.data;
};

export const roomFetch = async (roomId: string, signal?: AbortSignal): Promise<IRoom> => {
  const response = await virtuallyClient.get<IRoom>(`/v1/rooms/${roomId}`, { signal });

  return response.data;
};

export const roomParticipantsFetch = async (roomId: string, signal?: AbortSignal): Promise<IRoomParticipantsPage> => {
  const response = await virtuallyClient.get<IRoomParticipantsPage>(`/v1/rooms/${roomId}/participants`, {
    params: {
      page: 1,
      pageSize: ROOM_PARTICIPANTS_PAGE_SIZE,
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
