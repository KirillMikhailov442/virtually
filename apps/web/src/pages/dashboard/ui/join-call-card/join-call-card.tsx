import s from './join-call-card.module.scss';
import { Box, Button, Heading } from '@chakra-ui/react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { Input } from '@shared/ui';

import { DEFAULT_LOBBY_ID } from '@entities/call';

export const JoinCallCard = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const join = (): void => {
    void navigate({ to: RoutePath.Lobby, params: { callId: code.trim() || DEFAULT_LOBBY_ID } });
  };

  return (
    <Box as="section" className={s.card}>
      <Heading as="h2" fontSize="20px" fontWeight="700" margin={0}>
        {t('join.title')}
      </Heading>
      <label className={s.codeLabel} htmlFor="join-code">
        {t('join.codeLabel')}
      </label>
      <Box className={s.joinRow}>
        <Input id="join-code" onChange={setCode} placeholder={t('join.codePlaceholder')} value={code} />
        <Button
          _hover={{ bg: 'app.hover' }}
          bg="app.btn"
          borderRadius="var(--v-radius-control)"
          color="app.fg"
          fontSize="15px"
          fontWeight="600"
          height="var(--v-control)"
          onClick={join}
          paddingInline="20px"
          whiteSpace="nowrap"
        >
          {t('join.action')}
        </Button>
      </Box>
    </Box>
  );
};
