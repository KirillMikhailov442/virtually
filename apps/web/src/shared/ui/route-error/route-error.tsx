import type { ErrorComponentProps } from '@tanstack/react-router'
import { useTranslations } from '@shared/i18n'
import { PageError } from '@shared/ui'

export const RouteError = ({ error, reset }: ErrorComponentProps) => {
  const t = useTranslations()

  return (
    <PageError
      title={t.errorTitle}
      description={error instanceof Error ? error.message : t.errorDescription}
      onRetry={() => reset()}
    />
  )
}
