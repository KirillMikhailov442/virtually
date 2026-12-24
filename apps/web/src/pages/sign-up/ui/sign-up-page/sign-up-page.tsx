import { signUpSchema, type SignUpFormValues } from '../../model/sign-up.schema';
import s from './sign-up-page.module.scss';
import { Box, Button, Heading, Input, Text } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { AppLogo, Field, PasswordInput } from '@shared/ui';

import { MAX_EMAIL_LENGTH, MAX_NAME_LENGTH, MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from '@entities/user';

export const SignUpPage = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const schema = useMemo(() => signUpSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  const submit = (values: SignUpFormValues): void => {
    void navigate({ to: RoutePath.CheckEmail, search: { email: values.email } });
  };

  const goToSignIn = (): void => {
    void navigate({ to: RoutePath.SignIn });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box as="header">
          <AppLogo size="lg" />
        </Box>
        <Box className={s.card}>
          <Heading as="h1" fontSize="24px" fontWeight="700" margin={0} textAlign="center">
            {t('signUp.title')}
          </Heading>
          <form className={s.form} noValidate onSubmit={handleSubmit(submit)}>
            <Box className={s.nameRow}>
              <Field error={errors.firstName?.message} htmlFor="sign-up-first-name" label={t('signUp.firstName')}>
                <Input
                  autoComplete="given-name"
                  id="sign-up-first-name"
                  maxLength={MAX_NAME_LENGTH}
                  placeholder={t('signUp.placeholders.firstName')}
                  {...register('firstName')}
                />
              </Field>
              <Field error={errors.lastName?.message} htmlFor="sign-up-last-name" label={t('signUp.lastName')}>
                <Input
                  autoComplete="family-name"
                  id="sign-up-last-name"
                  maxLength={MAX_NAME_LENGTH}
                  placeholder={t('signUp.placeholders.lastName')}
                  {...register('lastName')}
                />
              </Field>
            </Box>
            <Field error={errors.email?.message} htmlFor="sign-up-email" label={t('signUp.email')}>
              <Input
                autoComplete="email"
                id="sign-up-email"
                maxLength={MAX_EMAIL_LENGTH}
                placeholder={t('signUp.placeholders.email')}
                type="email"
                {...register('email')}
              />
            </Field>
            <Field error={errors.password?.message} htmlFor="sign-up-password" label={t('signUp.password')}>
              <PasswordInput
                autoComplete="new-password"
                id="sign-up-password"
                maxLength={MAX_PASSWORD_LENGTH}
                placeholder={t('signUp.placeholders.password', { min: MIN_PASSWORD_LENGTH })}
                {...register('password')}
              />
            </Field>
            <Button
              _hover={{ bg: 'app.accentHover' }}
              bg="app.accent"
              borderRadius="var(--v-radius-control)"
              color="app.onAccent"
              fontSize="15px"
              fontWeight="600"
              height="var(--v-control)"
              marginTop="8px"
              type="submit"
              whiteSpace="nowrap"
            >
              {t('signUp.submit')}
            </Button>
          </form>
          <Text color="app.muted" fontSize="14px" margin={0} textAlign="center">
            {t('signUp.hasAccount')}{' '}
            <Button
              _hover={{ textDecoration: 'underline' }}
              color="app.fg"
              fontSize="14px"
              fontWeight="600"
              height="auto"
              onClick={goToSignIn}
              padding={0}
              variant="ghost"
            >
              {t('signUp.signInLink')}
            </Button>
          </Text>
        </Box>
      </Box>
    </Box>
  );
};
