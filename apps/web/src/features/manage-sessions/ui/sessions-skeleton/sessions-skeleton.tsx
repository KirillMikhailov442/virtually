import { SKELETON_ROW_IDS } from '../../model/sessions-skeleton.const';
import s from './sessions-skeleton.module.scss';

import { useTranslations } from '@shared/i18n';

export const SessionsSkeleton = () => {
  const t = useTranslations();

  return (
    <div aria-label={t('sessions.loading')} className={s.root} role="status">
      {SKELETON_ROW_IDS.map((rowId) => (
        <div key={rowId} aria-hidden="true" className={s.row}>
          <span className={s.icon} />
          <span className={s.lines}>
            <span className={s.title} />
            <span className={s.meta} />
            <span className={s.metaShort} />
          </span>
        </div>
      ))}
    </div>
  );
};
