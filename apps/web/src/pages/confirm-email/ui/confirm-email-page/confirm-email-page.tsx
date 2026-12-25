import type { ConfirmEmailResultKind } from '../../model/confirm-email-result.types';
import s from './confirm-email-page.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { useLoaderData, useNavigate } from '@tanstack/react-router';
import type { TFunction } from 'i18next';
import { CircleCheck, CircleX, MailCheck, TriangleAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { AppLogo } from '@shared/ui';

interface IConfirmEmailContent {
  icon: LucideIcon;
  color: string;
  title: string;
  description: string;
}

const getContent = (kind: ConfirmEmailResultKind, t: TFunction): IConfirmEmailContent => {
  switch (kind) {
    case 'confirmed':
      return {
        icon: CircleCheck,
        color: 'app.accent',
        title: t('confirmEmail.confirmed.title'),
        description: t('confirmEmail.confirmed.description'),
      };
    case 'already_confirmed':
      return {
        icon: MailCheck,
        color: 'app.accent',
        title: t('confirmEmail.alreadyConfirmed.title'),
        description: t('confirmEmail.alreadyConfirmed.description'),
      };
    case 'invalid':
      return {
        icon: CircleX,
        color: 'app.danger',
        title: t('confirmEmail.invalid.title'),
        description: t('confirmEmail.invalid.description'),
      };
    case 'error':
      return {
        icon: TriangleAlert,
        color: 'app.danger',
        title: t('confirmEmail.error.title'),
        description: t('confirmEmail.error.description'),
      };
  }
};

export const ConfirmEmailPage = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const result = useLoaderData({ from: RoutePath.ConfirmEmail });
  const content = getContent(result.kind, t);
  const Icon = content.icon;
  const isConfirmed = result.kind === 'confirmed' || result.kind === 'already_confirmed';

  const goToDashboard = (): void => {
    void navigate({ to: RoutePath.Dashboard });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <AppLogo size="lg" />
        <Box className={s.icon} color={content.color}>
          <Icon size={56} />
        </Box>
        <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
          {content.title}
        </Heading>
        <Text color="app.muted" lineHeight="1.5" margin={0}>
          {content.description}
        </Text>
        {isConfirmed && (
          <Button
            _hover={{ bg: 'app.accentHover' }}
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            color="app.onAccent"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={goToDashboard}
            paddingInline="20px"
            whiteSpace="nowrap"
          >
            {t('confirmEmail.goToDashboard')}
          </Button>
        )}
      </Box>
    </Box>
  );
};
