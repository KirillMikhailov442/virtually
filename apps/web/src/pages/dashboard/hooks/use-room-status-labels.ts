import { useTranslations } from '@shared/i18n';

import { RoomStatus } from '@entities/room';

export const useRoomStatusLabels = (): Record<RoomStatus, string> => {
  const t = useTranslations();

  return {
    [RoomStatus.Open]: t('calls.status.open'),
    [RoomStatus.Started]: t('calls.status.started'),
    [RoomStatus.Closed]: t('calls.status.closed'),
  };
};
