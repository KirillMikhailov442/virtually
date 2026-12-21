import type { ErrorComponentProps } from '@tanstack/react-router'
import { Button, Heading, Text, VStack } from '@chakra-ui/react'
import { useTranslations } from '@shared/i18n'

export const RouteError = ({ error, reset }: ErrorComponentProps) => {
  const t = useTranslations()

  return (
    <VStack width="100%" maxWidth="1200px" marginInline="auto" padding="64px 32px" textAlign="center" gap="12px">
      <Heading as="h1" margin={0} fontSize="24px" fontWeight="700">
        {t.errorTitle}
      </Heading>
      <Text margin={0} color="app.muted">
        {error instanceof Error ? error.message : t.errorDescription}
      </Text>
      <Button
        height="var(--v-control)"
        paddingInline="20px"
        borderRadius="var(--v-radius-control)"
        fontWeight="600"
        fontSize="15px"
        whiteSpace="nowrap"
        bg="app.btn"
        color="app.fg"
        _hover={{ bg: 'app.hover' }}
        onClick={() => reset()}
      >
        {t.errorRetry}
      </Button>
    </VStack>
  )
}
