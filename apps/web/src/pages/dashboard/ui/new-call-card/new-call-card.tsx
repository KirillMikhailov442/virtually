import s from './new-call-card.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';

import { useTranslations } from '@shared/i18n';
import { ModalId, useModal } from '@shared/modal';

export const NewCallCard = () => {
  const t = useTranslations();
  const { open: openCreateCall } = useModal(ModalId.CallCreate);

  return (
    <Box as="section" className={s.card}>
      <Heading as="h2" fontSize="20px" fontWeight="700" margin={0}>
        {t('newCall.title')}
      </Heading>
      <Text color="app.muted">{t('newCall.subtitle')}</Text>
      <Box className={s.cardActions}>
        <Button
          _hover={{ bg: 'app.accentHover' }}
          bg="app.accent"
          borderRadius="var(--v-radius-control)"
          color="app.onAccent"
          fontSize="15px"
          fontWeight="600"
          height="var(--v-control)"
          onClick={() => openCreateCall()}
          paddingInline="20px"
          whiteSpace="nowrap"
        >
          {t('newCall.create')}
        </Button>
        <Button
          _hover={{ bg: 'app.hover' }}
          bg="app.btn"
          borderRadius="var(--v-radius-control)"
          color="app.fg"
          fontSize="15px"
          fontWeight="600"
          height="var(--v-control)"
          onClick={() => openCreateCall()}
          paddingInline="20px"
          whiteSpace="nowrap"
        >
          {t('newCall.schedule')}
        </Button>
      </Box>
    </Box>
  );
};
