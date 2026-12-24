import { useProfileMenuItems } from '../../hooks/use-profile-menu-items';
import s from './profile-menu.module.scss';
import { Box, Menu, Portal } from '@chakra-ui/react';
import clsx from 'clsx';
import { LogOut } from 'lucide-react';

import { useLocale, useTranslations } from '@shared/i18n';

import { USER } from '@entities/user';

export const ProfileMenu = () => {
  const t = useTranslations();
  const { locale } = useLocale();
  const items = useProfileMenuItems();

  const user = USER[locale];
  const initials = user.name.charAt(0).toUpperCase();

  return (
    <Menu.Root positioning={{ placement: 'bottom-end', offset: { mainAxis: 8 } }}>
      <Menu.Trigger asChild>
        <button aria-label={t('profile.menuLabel')} className={s.avatarButton} type="button">
          {initials}
        </button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content className={s.menu}>
            <Box className={s.userRow}>
              <span aria-hidden="true" className={s.userAvatar}>
                {initials}
              </span>
              <Box display="flex" flexDirection="column" gap="2px" minWidth="0">
                <span className={s.userName}>{user.name}</span>
                <span className={s.userEmail}>{user.email}</span>
              </Box>
            </Box>
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Menu.Item
                  key={item.id}
                  className={s.menuItem}
                  closeOnSelect={item.closeOnSelect}
                  onClick={item.onSelect}
                  value={item.id}
                >
                  <Icon aria-hidden="true" className={s.menuItemIcon} size={16} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {item.value !== undefined && <span className={s.menuItemValue}>{item.value}</span>}
                </Menu.Item>
              );
            })}
            <Box className={s.menuFooter}>
              <Menu.Item className={clsx(s.menuItem, s.menuItemDanger)} closeOnSelect={true} value="logout">
                <LogOut aria-hidden="true" className={s.menuItemIcon} size={18} strokeWidth={1.8} />
                {t('profile.logout')}
              </Menu.Item>
            </Box>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};
