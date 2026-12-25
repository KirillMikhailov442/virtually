import { ROOMS_SKELETON_ROWS } from '../../model/rooms.const';
import s from './calls-skeleton.module.scss';
import { Box } from '@chakra-ui/react';
import clsx from 'clsx';

import { useTranslations } from '@shared/i18n';

export const CallsSkeleton = () => {
  const t = useTranslations();

  return (
    <Box aria-busy="true" aria-label={t('calls.loading')} as="section" className={s.table} role="status">
      <div aria-hidden="true" className={s.scroll}>
        <div className={clsx(s.row, s.headRow)}>
          <span>{t('calls.table.topic')}</span>
          <span>{t('calls.table.duration')}</span>
          <span>{t('calls.table.status')}</span>
          <span>{t('calls.table.participants')}</span>
          <span className={s.actionsHeader}>{t('rowActions.label')}</span>
        </div>
        {ROOMS_SKELETON_ROWS.map((rowId) => (
          <div key={rowId} className={clsx(s.row, s.bodyRow)}>
            <span className={clsx(s.bar, s.topicBar)} />
            <span className={clsx(s.bar, s.durationBar)} />
            <span className={clsx(s.bar, s.statusBar)} />
            <span className={clsx(s.bar, s.participantsBar)} />
            <span className={clsx(s.bar, s.actionBar)} />
          </div>
        ))}
      </div>
    </Box>
  );
};
