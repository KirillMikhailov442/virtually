import { Button, Heading, Text, VStack } from '@chakra-ui/react';
import type { ErrorComponentProps } from '@tanstack/react-router';

import { useTranslations } from '@shared/i18n';

export const RouteError = ({ error, reset }: ErrorComponentProps) => {
  const t = useTranslations();

  return (
    <VStack gap="12px" marginInline="auto" maxWidth="1200px" padding="64px 32px" textAlign="center" width="100%">
      <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
        {t('errors.title')}
      </Heading>
      <Text color="app.muted" margin={0}>
        {error instanceof Error ? error.message : t('errors.description')}
      </Text>
      <Button
        _hover={{ bg: 'app.hover' }}
        bg="app.btn"
        borderRadius="var(--v-radius-control)"
        color="app.fg"
        fontSize="15px"
        fontWeight="600"
        height="var(--v-control)"
        onClick={() => reset()}
        paddingInline="20px"
        whiteSpace="nowrap"
      >
        {t('errors.retry')}
      </Button>
    </VStack>
  );
};
