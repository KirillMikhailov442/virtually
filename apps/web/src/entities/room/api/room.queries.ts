import type { IRoomsQuery } from '../types';
import { roomListKeys } from './room-keys.const';
import { roomsFetch } from './room.api';
import { infiniteQueryOptions } from '@tanstack/react-query';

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
