import { RoomMutationKeys, RoomQueryKeys } from './room-keys.const';
import { endRoomFetch, startRoomFetch } from './room.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useStartRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [RoomMutationKeys.Start],
    mutationFn: startRoomFetch,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [RoomQueryKeys.List] });
    },
  });
};

export const useEndRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [RoomMutationKeys.End],
    mutationFn: endRoomFetch,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [RoomQueryKeys.List] });
    },
  });
};
