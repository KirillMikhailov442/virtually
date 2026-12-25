import { SessionRow } from '../session-row';
import { SessionsSkeleton } from '../sessions-skeleton';
import s from './sessions-list.module.scss';
import { useInfiniteQuery } from '@tanstack/react-query';

import { useTranslations } from '@shared/i18n';

import { mySessionsInfiniteQueryOptions } from '@entities/session';

interface SessionsListProps {
  enabled: boolean;
}

export const SessionsList = ({ enabled }: SessionsListProps) => {
  const t = useTranslations();
  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfiniteQuery({
    ...mySessionsInfiniteQueryOptions(),
    enabled,
  });

  if (isPending) {
    return <SessionsSkeleton />;
  }

  if (isError) {
    return (
      <div className={s.state} role="alert">
        <p className={s.stateText}>{t('sessions.loadFailed')}</p>
        <button
          className={s.stateButton}
          onClick={() => {
            void refetch();
          }}
          type="button"
        >
          {t('errors.retry')}
        </button>
      </div>
    );
  }

  const sessions = data.pages.flatMap((page) => page.items);

  if (sessions.length === 0) {
    return <p className={s.empty}>{t('sessions.empty')}</p>;
  }

  return (
    <div className={s.list}>
      <ul className={s.items}>
        {sessions.map((session) => (
          <SessionRow key={session.sessionId} session={session} />
        ))}
      </ul>
      {hasNextPage && (
        <div className={s.more}>
          <button
            aria-busy={isFetchingNextPage}
            className={s.moreButton}
            disabled={isFetchingNextPage}
            onClick={() => {
              void fetchNextPage();
            }}
            type="button"
          >
            {isFetchingNextPage ? t('sessions.loadingMore') : t('sessions.loadMore')}
          </button>
        </div>
      )}
    </div>
  );
};
