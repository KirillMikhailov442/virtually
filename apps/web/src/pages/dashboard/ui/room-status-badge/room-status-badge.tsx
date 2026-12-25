import s from './room-status-badge.module.scss';
import clsx from 'clsx';

import { useTranslations } from '@shared/i18n';

import { RoomStatus } from '@entities/room';

interface RoomStatusBadgeProps {
  status: string;
}

export const RoomStatusBadge = ({ status }: RoomStatusBadgeProps) => {
  const t = useTranslations();

  if (status === RoomStatus.Open) {
    return <span className={clsx(s.badge, s.open)}>{t('calls.status.open')}</span>;
  }

  if (status === RoomStatus.Started) {
    return <span className={clsx(s.badge, s.started)}>{t('calls.status.started')}</span>;
  }

  if (status === RoomStatus.Closed) {
    return <span className={clsx(s.badge, s.closed)}>{t('calls.status.closed')}</span>;
  }

  return <span className={clsx(s.badge, s.unknown)}>{t('calls.status.unknown')}</span>;
};
