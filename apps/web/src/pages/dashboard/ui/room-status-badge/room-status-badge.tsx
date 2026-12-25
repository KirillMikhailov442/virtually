import { useRoomStatusLabels } from '../../hooks/use-room-status-labels';

import { useTranslations } from '@shared/i18n';

import { RoomStatus } from '@entities/room';

interface RoomStatusBadgeProps {
  status: RoomStatus;
}

export const RoomStatusBadge = ({ status }: RoomStatusBadgeProps) => {
  const t = useTranslations();
  const statusLabels = useRoomStatusLabels();

  switch (status) {
    case RoomStatus.Open:
    case RoomStatus.Started:
    case RoomStatus.Closed:
      return <span>{statusLabels[status]}</span>;
    default:
      return <span>{t('calls.status.unknown')}</span>;
  }
};
