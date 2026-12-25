import { EmptyCalls } from '../empty-calls';
import s from './rooms-empty.module.scss';
import { RotateCcw, SearchX, Video } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { ModalId, useModal } from '@shared/modal';

interface RoomsEmptyProps {
  isFiltered: boolean;
  onReset: () => void;
}

export const RoomsEmpty = ({ isFiltered, onReset }: RoomsEmptyProps) => {
  const t = useTranslations();
  const { open: openCreateCall } = useModal(ModalId.CallCreate);

  if (isFiltered) {
    return (
      <EmptyCalls
        action={
          <button className={s.actionButton} onClick={onReset} type="button">
            <RotateCcw aria-hidden="true" size={16} />
            {t('calls.resetFilters')}
          </button>
        }
        description={t('calls.emptyFilteredDescription')}
        illustration={<SearchX size={48} strokeWidth={1.75} />}
        title={t('calls.emptyFilteredTitle')}
      />
    );
  }

  return (
    <EmptyCalls
      action={
        <button className={s.actionButton} onClick={() => openCreateCall()} type="button">
          {t('newCall.create')}
        </button>
      }
      description={t('calls.emptyDescription')}
      illustration={<Video size={48} strokeWidth={1.75} />}
      title={t('calls.emptyTitle')}
    />
  );
};
