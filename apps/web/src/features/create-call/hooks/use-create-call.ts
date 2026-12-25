import type { CallSubmitMode } from '../types';

import { useTranslations } from '@shared/i18n';
import { toaster } from '@shared/ui';

import { useCreateRoom, useStartRoom } from '@entities/room';
import type { ICreateRoomRequest, IRoom } from '@entities/room';

interface ICreateCallResult {
  room: IRoom;
  isStarted: boolean;
}

export const useCreateCall = () => {
  const t = useTranslations();
  const createRoom = useCreateRoom();
  const startRoom = useStartRoom();

  const createCall = async (request: ICreateRoomRequest, mode: CallSubmitMode): Promise<ICreateCallResult | null> => {
    try {
      const room = await createRoom.mutateAsync(request);

      if (mode !== 'now') {
        return { room, isStarted: false };
      }

      try {
        await startRoom.mutateAsync(room.id);

        return { room, isStarted: true };
      } catch {
        toaster.create({ type: 'error', title: t('calls.startFailed') });

        return { room, isStarted: false };
      }
    } catch {
      toaster.create({ type: 'error', title: t('createCall.errors.createFailed') });

      return null;
    }
  };

  return {
    createCall,
    isPending: createRoom.isPending || startRoom.isPending,
  };
};
