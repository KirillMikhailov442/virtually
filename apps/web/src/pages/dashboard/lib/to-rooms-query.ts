import { ROOMS_STATUS_ALL } from '../model/rooms-filters.const';
import type { IRoomsFilters } from '../types';

import type { IRoomsQuery } from '@entities/room';

export const toRoomsQuery = (filters: IRoomsFilters): IRoomsQuery => {
  const search = filters.search.trim();

  return {
    status: filters.status === ROOMS_STATUS_ALL ? undefined : filters.status,
    search: search === '' ? undefined : search,
  };
};
