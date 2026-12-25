import { signInSchema, type SignInFormValues } from '../../model/sign-in.schema';
import s from './sign-in-page.module.scss';
import { Box, Button, Heading, Input, Text } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { ApiError, ApiErrorCode } from '@virtually/http';
import type { TFunction } from 'i18next';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { AppLogo, Field, PasswordInput, toaster } from '@shared/ui';

import { useLogin } from '@entities/session';
import { MAX_EMAIL_LENGTH, MAX_PASSWORD_LENGTH } from '@entities/user';

const getSignInErrorTitle = (error: unknown, t: TFunction): string => {
  if (error instanceof ApiError) {
    if (error.code === ApiErrorCode.InvalidCredentials) {
      return t('signIn.errors.invalidCredentials');
    }

    if (error.code === ApiErrorCode.EmailNotConfirmed) {
      return t('signIn.errors.emailNotConfirmed');
    }
  }

  return t('signIn.errors.submitFailed');
};

const getSignInSubmitLabel = (isPending: boolean, t: TFunction): string => {
  if (isPending) {
    return t('signIn.submitting');
  }

  return t('signIn.submit');
};

export const SignInPage = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const schema = useMemo(() => signInSchema(t), [t]);
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const submit = async (values: SignInFormValues): Promise<void> => {
    try {
      await loginMutation.mutateAsync(values);
      await navigate({ to: RoutePath.Dashboard });
    } catch (error) {
      let description: string | undefined;

      if (error instanceof ApiError && error.code === ApiErrorCode.ValidationError && error.details !== null) {
        description = error.details.map((detail) => detail.message).join('; ');
      }

      toaster.create({
        title: getSignInErrorTitle(error, t),
        description,
        type: 'error',
      });
    }
  };

  const goToSignUp = (): void => {
    void navigate({ to: RoutePath.SignUp });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box as="header">
          <AppLogo size="lg" />
        </Box>
        <Box className={s.card}>
          <Heading as="h1" fontSize="24px" fontWeight="700" margin={0} textAlign="center">
            {t('signIn.title')}
          </Heading>
          <form className={s.form} noValidate onSubmit={handleSubmit(submit)}>
            <Field error={errors.email?.message} htmlFor="sign-in-email" label={t('signIn.email')}>
              <Input
                autoComplete="email"
                id="sign-in-email"
                maxLength={MAX_EMAIL_LENGTH}
                placeholder={t('signIn.placeholders.email')}
                type="email"
                {...register('email')}
              />
            </Field>
            <Field error={errors.password?.message} htmlFor="sign-in-password" label={t('signIn.password')}>
              <PasswordInput
                autoComplete="current-password"
                id="sign-in-password"
                maxLength={MAX_PASSWORD_LENGTH}
                placeholder={t('signIn.placeholders.password')}
                {...register('password')}
              />
            </Field>
            <Button
              _hover={{ bg: 'app.accentHover' }}
              bg="app.accent"
              borderRadius="var(--v-radius-control)"
              color="app.onAccent"
              disabled={loginMutation.isPending}
              fontSize="15px"
              fontWeight="600"
              height="var(--v-control)"
              marginTop="8px"
              type="submit"
              whiteSpace="nowrap"
            >
              {getSignInSubmitLabel(loginMutation.isPending, t)}
            </Button>
          </form>
          <Text color="app.muted" fontSize="14px" margin={0} textAlign="center">
            {t('signIn.noAccount')}{' '}
            <Button
              _hover={{ textDecoration: 'underline' }}
              color="app.fg"
              fontSize="14px"
              fontWeight="600"
              height="auto"
              onClick={goToSignUp}
              padding={0}
              variant="ghost"
            >
              {t('signIn.signUpLink')}
            </Button>
          </Text>
        </Box>
      </Box>
    </Box>
  );
};
