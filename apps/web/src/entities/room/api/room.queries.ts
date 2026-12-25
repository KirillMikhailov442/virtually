import type { IRoomsQuery } from '../types';
import { roomDetailKeys, roomListKeys, roomParticipantsKeys } from './room-keys.const';
import { roomFetch, roomParticipantsFetch, roomsFetch } from './room.api';
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';

export const roomsInfiniteQueryOptions = (filters: IRoomsQuery) =>
  infiniteQueryOptions({
    queryKey: roomListKeys.filtered(filters),
    queryFn: ({ pageParam, signal }) => roomsFetch(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, pageSize, total } = lastPage.meta;

      return page * pageSize < total ? page + 1 : undefined;
    },
  });

export const roomQueryOptions = (roomId: string) =>
  queryOptions({
    queryKey: roomDetailKeys.byId(roomId),
    queryFn: ({ signal }) => roomFetch(roomId, signal),
  });

export const roomParticipantsQueryOptions = (roomId: string) =>
  queryOptions({
    queryKey: roomParticipantsKeys.byRoomId(roomId),
    queryFn: ({ signal }) => roomParticipantsFetch(roomId, signal),
  });
