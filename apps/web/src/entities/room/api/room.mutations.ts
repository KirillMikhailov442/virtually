import type { ICreateRoomRequest } from '../types';
import { roomDetailKeys, RoomMutationKeys, RoomQueryKeys } from './room-keys.const';
import { createRoomFetch, endRoomFetch, startRoomFetch } from './room.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useCreateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [RoomMutationKeys.Create],
    mutationFn: (request: ICreateRoomRequest) => createRoomFetch(request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [RoomQueryKeys.List] });
    },
  });
};

export const useStartRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [RoomMutationKeys.Start],
    mutationFn: startRoomFetch,
    onSuccess: (_data, roomId) => {
      void queryClient.invalidateQueries({ queryKey: [RoomQueryKeys.List] });
      void queryClient.invalidateQueries({ queryKey: roomDetailKeys.byId(roomId) });
    },
  });
};

export const useEndRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [RoomMutationKeys.End],
    mutationFn: endRoomFetch,
    onSuccess: (_data, roomId) => {
      void queryClient.invalidateQueries({ queryKey: [RoomQueryKeys.List] });
      void queryClient.invalidateQueries({ queryKey: roomDetailKeys.byId(roomId) });
    },
  });
};
