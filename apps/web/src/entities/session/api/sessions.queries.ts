import { mySessionsKeys } from './sessions-keys.const';
import { mySessionsFetch } from './sessions.api';
import { infiniteQueryOptions } from '@tanstack/react-query';

export const mySessionsInfiniteQueryOptions = () =>
  infiniteQueryOptions({
    queryKey: mySessionsKeys.list(),
    queryFn: ({ pageParam, signal }) => mySessionsFetch(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, pageSize, total } = lastPage.meta;

      return page * pageSize < total ? page + 1 : undefined;
    },
  });
