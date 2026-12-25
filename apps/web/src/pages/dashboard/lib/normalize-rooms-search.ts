import { ROOMS_FILTER_DEFAULTS } from '../model/rooms-filters.const';
import type { RoomsSearch } from '../model/rooms-search.schema';
import type { IRoomsFilters } from '../types';

export const normalizeRoomsSearch = (search: RoomsSearch): IRoomsFilters => ({
  status: search.status ?? ROOMS_FILTER_DEFAULTS.status,
  search: (search.search ?? ROOMS_FILTER_DEFAULTS.search).trim(),
});
