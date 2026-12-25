import { formatCountdown } from '../../model/check-email.const';
import s from './check-email-page.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { useNavigate } from '@tanstack/react-router';
import { ApiError, ApiErrorCode } from '@virtually/http';
import type { TFunction } from 'i18next';
import { useAtomValue } from 'jotai';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { AppLogo } from '@shared/ui';

import { sessionAtom } from '@entities/session';
import { useEmailConfirmationCooldown, useResendEmailConfirmation } from '@entities/user';

const getResendErrorMessage = (error: Error | null, t: TFunction): string | null => {
  if (error === null) {
    return null;
  }

  if (error instanceof ApiError) {
    if (error.code === ApiErrorCode.EmailConfirmationResendTooOften) {
      return t('checkEmail.resendTooOften');
    }

    if (error.code === ApiErrorCode.EmailAlreadyConfirmed) {
      return t('checkEmail.alreadyConfirmed');
    }
  }

  return t('checkEmail.resendFailed');
};

const getResendButtonLabel = (isPending: boolean, remainingSeconds: number, t: TFunction): string => {
  if (isPending) {
    return t('checkEmail.resending');
  }

  if (remainingSeconds > 0) {
    return t('checkEmail.resendIn', { time: formatCountdown(remainingSeconds) });
  }

  return t('checkEmail.resend');
};

export const CheckEmailPage = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const session = useAtomValue(sessionAtom);
  const resendMutation = useResendEmailConfirmation();
  const { remainingSeconds, isCooldownActive, startCooldown } = useEmailConfirmationCooldown();

  const description =
    session.user === null
      ? t('checkEmail.description')
      : t('checkEmail.descriptionWithEmail', { email: session.user.email });
  const resendButtonLabel = getResendButtonLabel(resendMutation.isPending, remainingSeconds, t);
  const isResendDisabled = resendMutation.isPending || isCooldownActive;
  const resendErrorMessage = getResendErrorMessage(resendMutation.error, t);

  const goToSignUp = (): void => {
    void navigate({ to: RoutePath.SignUp });
  };

  const resendEmail = (): void => {
    resendMutation.mutate(undefined, {
      onSuccess: startCooldown,
      onError: (error) => {
        if (error instanceof ApiError && error.code === ApiErrorCode.EmailConfirmationResendTooOften) {
          startCooldown();
        }
      },
    });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <AppLogo size="lg" />
        <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
          {t('checkEmail.title')}
        </Heading>
        <Text color="app.muted" lineHeight="1.5" margin={0}>
          {description}
        </Text>
        <Text color="app.muted" fontSize="13px" margin={0}>
          {t('checkEmail.spamHint')}
        </Text>
        {session.isAuthorized && (
          <Button
            _hover={{ bg: 'app.accentHover' }}
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            color="app.onAccent"
            disabled={isResendDisabled}
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={resendEmail}
            paddingInline="20px"
            whiteSpace="nowrap"
          >
            {resendButtonLabel}
          </Button>
        )}
        {resendMutation.isSuccess && (
          <Text color="app.muted" fontSize="14px" margin={0}>
            {t('checkEmail.resendSuccess')}
          </Text>
        )}
        {resendErrorMessage !== null && (
          <Text color="app.danger" fontSize="14px" margin={0}>
            {resendErrorMessage}
          </Text>
        )}
        <Button
          _hover={{ bg: 'app.hover' }}
          alignSelf="flex-start"
          bg="app.btn"
          borderRadius="var(--v-radius-control)"
          color="app.fg"
          fontSize="15px"
          fontWeight="600"
          height="var(--v-control)"
          onClick={goToSignUp}
          paddingInline="20px"
        >
          {t('checkEmail.back')}
        </Button>
      </Box>
    </Box>
  );
};
