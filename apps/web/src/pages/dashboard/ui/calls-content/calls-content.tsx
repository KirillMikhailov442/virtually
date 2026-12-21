import { Box } from '@chakra-ui/react'
import { Video } from 'lucide-react'
import { useTranslations } from '@shared/i18n'
import type { ICallRecord } from '@entities/call'

import { CallsTable } from '../calls-table'
import { EmptyCalls } from '../empty-calls'
import s from './calls-content.module.scss'

interface CallsContentProps {
  calls: readonly ICallRecord[]
}

export const CallsContent = ({ calls }: CallsContentProps) => {
  const t = useTranslations()

  if (calls.length === 0) {
    return (
      <EmptyCalls
        illustration={<Video size={48} strokeWidth={1.75} />}
        title={t.callsEmptyTitle}
        description={t.callsEmptyDescription}
        action={
          <Box
            as="button"
            className={s.createButton}
            height="var(--v-control)"
            paddingInline="20px"
            borderRadius="var(--v-radius-control)"
            fontWeight="600"
            fontSize="15px"
            whiteSpace="nowrap"
            bg="app.accent"
            color="app.onAccent"
            _hover={{ bg: 'app.accentHover' }}
          >
            {t.createCall}
          </Box>
        }
      />
    )
  }

  return <CallsTable calls={calls} />
}
