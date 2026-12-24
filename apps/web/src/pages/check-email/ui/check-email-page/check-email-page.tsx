import s from './check-email-page.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { useNavigate, useSearch } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { AppLogo } from '@shared/ui';

export const CheckEmailPage = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { email } = useSearch({ from: RoutePath.CheckEmail });

  const goToSignUp = (): void => {
    void navigate({ to: RoutePath.SignUp });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <AppLogo size="lg" />
        <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
          {t('checkEmail.title')}
        </Heading>
        <Text color="app.muted" lineHeight="1.5" margin={0}>
          {email === undefined ? t('checkEmail.description') : t('checkEmail.descriptionWithEmail', { email })}
        </Text>
        <Text color="app.muted" fontSize="13px" margin={0}>
          {t('checkEmail.spamHint')}
        </Text>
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
