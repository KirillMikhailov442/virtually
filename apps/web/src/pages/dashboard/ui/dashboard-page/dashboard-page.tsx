import { CallsContent } from '../calls-content';
import s from './dashboard-page.module.scss';
import { Box, Button } from '@chakra-ui/react';

import { useTranslations } from '@shared/i18n';
import { useIsTablet } from '@shared/lib';
import { ModalId, useModal } from '@shared/modal';
import { AppLogo } from '@shared/ui';

import { ProfileMenu } from '@widgets/profile-menu';

export const DashboardPage = () => {
  const t = useTranslations();
  const isTablet = useIsTablet();
  const { open: openCreateCall } = useModal(ModalId.CallCreate);
  const { open: openJoinCall } = useModal(ModalId.CallJoin);

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box
          alignItems="center"
          as="header"
          className={s.header}
          display="flex"
          flexWrap="wrap"
          gap="12px"
          justifyContent="space-between"
        >
          <AppLogo titleAs="h1" />
          <Box className={s.headerActions}>
            {!isTablet && (
              <Box className={s.headerButtons}>
                <Button
                  borderRadius="var(--v-radius-control)"
                  className={s.createButton}
                  fontSize="14px"
                  fontWeight="600"
                  height="36px"
                  onClick={() => openCreateCall()}
                  paddingInline="16px"
                  whiteSpace="nowrap"
                >
                  {t('dashboard.create')}
                </Button>
                <Button
                  _hover={{ bg: 'app.hover' }}
                  bg="app.btn"
                  borderRadius="var(--v-radius-control)"
                  color="app.fg"
                  fontSize="14px"
                  fontWeight="600"
                  height="36px"
                  onClick={() => openJoinCall()}
                  paddingInline="16px"
                  whiteSpace="nowrap"
                >
                  {t('dashboard.join')}
                </Button>
              </Box>
            )}
            <ProfileMenu />
          </Box>
        </Box>
        <CallsContent />
      </Box>
    </Box>
  );
};
