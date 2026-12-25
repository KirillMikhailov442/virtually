import { useProfileMenuItems } from '../../hooks/use-profile-menu-items';
import { getProfileMenuUserView } from '../../lib/get-profile-menu-user-view';
import s from './profile-menu.module.scss';
import { Box, Menu, Portal } from '@chakra-ui/react';
import clsx from 'clsx';
import { Fragment } from 'react';

import { useTranslations } from '@shared/i18n';

import { useSession } from '@entities/session';
import { UserAvatar } from '@entities/user';

export const ProfileMenu = () => {
  const t = useTranslations();
  const { items, logoutItem } = useProfileMenuItems();
  const { session } = useSession();
  const { fullName, initials, avatarUrl } = getProfileMenuUserView(session.user);
  const LogoutIcon = logoutItem.icon;

  return (
    <Menu.Root positioning={{ placement: 'bottom-end', offset: { mainAxis: 8 } }}>
      <Menu.Trigger asChild>
        <button aria-label={t('profile.menuLabel')} className={s.avatarButton} type="button">
          <UserAvatar avatarUrl={avatarUrl} initials={initials} />
        </button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content className={s.menu}>
            <Box className={s.userRow}>
              <span aria-hidden="true" className={s.userAvatar}>
                <UserAvatar avatarUrl={avatarUrl} initials={initials} />
              </span>
              <Box className={s.userInfo} display="flex" flexDirection="column" gap="2px" minWidth="0">
                <span className={s.userName}>{fullName}</span>
                <span className={s.userEmail}>{session.user?.email}</span>
              </Box>
            </Box>
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Fragment key={item.id}>
                  {item.dividerBefore === true && <Box className={s.menuDivider} />}
                  <Menu.Item
                    className={s.menuItem}
                    closeOnSelect={item.closeOnSelect}
                    onClick={item.onSelect}
                    value={item.id}
                  >
                    <Icon aria-hidden="true" className={s.menuItemIcon} size={16} strokeWidth={1.8} />
                    <span>{item.label}</span>
                    {item.value !== undefined && <span className={s.menuItemValue}>{item.value}</span>}
                  </Menu.Item>
                </Fragment>
              );
            })}
            <Box className={s.menuFooter}>
              <Menu.Item
                className={clsx(s.menuItem, s.menuItemDanger)}
                closeOnSelect={logoutItem.closeOnSelect}
                disabled={logoutItem.disabled}
                onClick={logoutItem.onSelect}
                value={logoutItem.id}
              >
                <LogoutIcon aria-hidden="true" className={s.menuItemIcon} size={18} strokeWidth={1.8} />
                {logoutItem.label}
              </Menu.Item>
            </Box>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
