import { ROOMS_STATUS_ALL, ROOMS_STATUS_FILTERS } from '../model/rooms-filters.const';
import type { IRoomsStatusFilterItem, RoomsStatusFilter } from '../types';

import { useTranslations } from '@shared/i18n';

import { RoomStatus } from '@entities/room';

export const useStatusFilterItems = (): readonly IRoomsStatusFilterItem[] => {
  const t = useTranslations();

  const labels: Record<RoomsStatusFilter, string> = {
    [ROOMS_STATUS_ALL]: t('calls.status.all'),
    [RoomStatus.Open]: t('calls.status.open'),
    [RoomStatus.Started]: t('calls.status.started'),
    [RoomStatus.Closed]: t('calls.status.closed'),
  };

  return ROOMS_STATUS_FILTERS.map((status) => ({ status, label: labels[status] }));
};
