import { ROOMS_LOAD_MORE_ROOT_MARGIN } from '../model/rooms.const';
import { useEffect, useRef } from 'react';

export const useRoomsTableScroll = (canLoadMore: boolean, onLoadMore: () => void, resetKey: string) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [resetKey]);

  useEffect(() => {
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;

    if (!canLoadMore || root === null || sentinel === null) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry?.isIntersecting === true) {
          onLoadMore();
        }
      },
      { root, rootMargin: ROOMS_LOAD_MORE_ROOT_MARGIN },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [canLoadMore, onLoadMore]);

  return { scrollRef, sentinelRef };
};
