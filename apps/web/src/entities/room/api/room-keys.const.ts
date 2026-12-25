import type { IRoomsQuery } from '../types';

export enum RoomQueryKeys {
  List = 'rooms:list',
}

export enum RoomMutationKeys {
  Start = 'rooms:start',
  End = 'rooms:end',
}

export const roomListKeys = {
  filtered: (filters: IRoomsQuery) => [RoomQueryKeys.List, filters.search ?? '', filters.status ?? ''] as const,
};
