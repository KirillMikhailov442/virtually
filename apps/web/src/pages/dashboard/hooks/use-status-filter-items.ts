import { ROOMS_STATUS_ALL, ROOMS_STATUS_FILTERS } from '../model/rooms-filters.const';
import type { IRoomsStatusFilterItem, RoomsStatusFilter } from '../types';
import { useRoomStatusLabels } from './use-room-status-labels';

import { useTranslations } from '@shared/i18n';

export const useStatusFilterItems = (): readonly IRoomsStatusFilterItem[] => {
  const t = useTranslations();
  const statusLabels = useRoomStatusLabels();

  const labels: Record<RoomsStatusFilter, string> = {
    [ROOMS_STATUS_ALL]: t('calls.status.all'),
    ...statusLabels,
  };

  return ROOMS_STATUS_FILTERS.map((status) => ({ status, label: labels[status] }));
};
