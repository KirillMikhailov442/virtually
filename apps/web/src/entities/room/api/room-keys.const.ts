import type { IRoomsQuery } from '../types';

export enum RoomQueryKeys {
  List = 'rooms:list',
  Detail = 'rooms:detail',
  Participants = 'rooms:participants',
}

export enum RoomMutationKeys {
  Create = 'rooms:create',
  Start = 'rooms:start',
  End = 'rooms:end',
}

export const roomListKeys = {
  filtered: (filters: IRoomsQuery) => [RoomQueryKeys.List, filters.search ?? '', filters.status ?? ''] as const,
};

export const roomDetailKeys = {
  byId: (roomId: string) => [RoomQueryKeys.Detail, roomId] as const,
};

export const roomParticipantsKeys = {
  byRoomId: (roomId: string) => [RoomQueryKeys.Participants, roomId] as const,
};
