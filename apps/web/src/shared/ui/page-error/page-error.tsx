import { Button, Heading, Text, VStack } from '@chakra-ui/react'
import { useTranslations } from '@shared/i18n'

import s from './page-error.module.scss'

interface PageErrorProps {
  title: string
  description: string
  onRetry: () => void
}

export const PageError = ({ title, description, onRetry }: PageErrorProps) => {
  const t = useTranslations()

  return (
    <VStack className={s.error} gap="12px">
      <Heading as="h1" margin={0} fontSize="24px" fontWeight="700">
        {title}
      </Heading>
      <Text margin={0} color="app.muted">
        {description}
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
        onClick={onRetry}
      >
        {t.errorRetry}
      </Button>
    </VStack>
  )
}
