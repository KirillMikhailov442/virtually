import { useRoomsSearchField } from '../../hooks/use-rooms-search-field';
import { useStatusFilterItems } from '../../hooks/use-status-filter-items';
import type { RoomsStatusFilter } from '../../types';
import s from './rooms-toolbar.module.scss';
import { Heading } from '@chakra-ui/react';
import clsx from 'clsx';
import { Search } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { Input } from '@shared/ui';

interface RoomsToolbarProps {
  status: RoomsStatusFilter;
  search: string;
  onStatusChange: (status: RoomsStatusFilter) => void;
  onSearchChange: (search: string) => void;
}

export const RoomsToolbar = ({ status, search, onStatusChange, onSearchChange }: RoomsToolbarProps) => {
  const t = useTranslations();
  const statusItems = useStatusFilterItems();
  const searchField = useRoomsSearchField(search, onSearchChange);

  return (
    <div className={s.toolbar}>
      <Heading as="h2" className={s.title} fontSize="20px" fontWeight="700" margin={0}>
        {t('calls.history')}
      </Heading>
      <div className={s.controls}>
        <div aria-label={t('calls.statusFilterLabel')} className={s.statuses} role="group">
          {statusItems.map((item) => {
            const isActive = item.status === status;

            return (
              <button
                key={item.status}
                aria-pressed={isActive}
                className={clsx(s.statusButton, isActive && s.statusButtonActive)}
                onClick={() => onStatusChange(item.status)}
                type="button"
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className={s.search}>
          <label className={s.searchLabel} htmlFor="rooms-search">
            {t('calls.searchLabel')}
          </label>
          <Search aria-hidden="true" className={s.searchIcon} size={16} strokeWidth={1.8} />
          <Input
            id="rooms-search"
            onChange={searchField.onChange}
            placeholder={t('calls.searchPlaceholder')}
            value={searchField.value}
          />
        </div>
      </div>
    </div>
  );
};
