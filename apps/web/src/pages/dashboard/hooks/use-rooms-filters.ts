import { normalizeRoomsSearch } from '../lib/normalize-rooms-search';
import { ROOMS_FILTER_DEFAULTS } from '../model/rooms-filters.const';
import type { RoomsSearch } from '../model/rooms-search.schema';
import type { IRoomsFilters, RoomsStatusFilter } from '../types';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useCallback, useMemo } from 'react';

import { RoutePath } from '@shared/config';

const toRoomsSearch = (filters: IRoomsFilters): RoomsSearch => ({
  status: filters.status === ROOMS_FILTER_DEFAULTS.status ? undefined : filters.status,
  search: filters.search === ROOMS_FILTER_DEFAULTS.search ? undefined : filters.search,
});

export const useRoomsFilters = () => {
  const search = useSearch({ from: RoutePath.Dashboard });
  const navigate = useNavigate();
  const filters = useMemo(() => normalizeRoomsSearch(search), [search]);

  const apply = useCallback(
    (patch: Partial<IRoomsFilters>) => {
      const nextFilters: IRoomsFilters = { ...filters, ...patch };

      void navigate({
        to: RoutePath.Dashboard,
        search: toRoomsSearch(nextFilters),
        replace: true,
        resetScroll: false,
      });
    },
    [filters, navigate],
  );

  const setStatus = useCallback((status: RoomsStatusFilter) => apply({ status }), [apply]);

  const setSearch = useCallback((value: string) => apply({ search: value.trim() }), [apply]);

  const reset = useCallback(() => apply({ ...ROOMS_FILTER_DEFAULTS }), [apply]);

  return { filters, setStatus, setSearch, reset };
};
