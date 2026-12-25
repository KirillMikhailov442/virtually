import { toRoomsQuery } from '../../lib/to-rooms-query';
import { ROOMS_FILTER_DEFAULTS } from '../../model/rooms-filters.const';
import type { IRoomsFilters } from '../../types';
import { CallsSkeleton } from '../calls-skeleton';
import { CallsTable } from '../calls-table';
import { RoomsEmpty } from '../rooms-empty';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';

import { roomsInfiniteQueryOptions } from '@entities/room';

interface CallsListProps {
  filters: IRoomsFilters;
  onReset: () => void;
}

export const CallsList = ({ filters, onReset }: CallsListProps) => {
  const query = useMemo(() => toRoomsQuery(filters), [filters]);
  const { data, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage } = useInfiniteQuery({
    ...roomsInfiniteQueryOptions(query),
    throwOnError: true,
  });
  const isCallsLoading = isFetching && !isFetchingNextPage;
  const isFiltered = filters.status !== ROOMS_FILTER_DEFAULTS.status || filters.search !== ROOMS_FILTER_DEFAULTS.search;

  const loadMore = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  if (isCallsLoading || data === undefined) {
    return <CallsSkeleton />;
  }

  const rooms = data.pages.flatMap((page) => page.items);

  if (rooms.length === 0) {
    return <RoomsEmpty isFiltered={isFiltered} onReset={onReset} />;
  }

  return (
    <CallsTable
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      onLoadMore={loadMore}
      resetKey={`${filters.status}:${filters.search}`}
      rooms={rooms}
    />
  );
};
