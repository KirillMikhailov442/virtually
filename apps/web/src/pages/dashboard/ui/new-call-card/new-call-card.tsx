import { Box, Button, Heading, Text } from '@chakra-ui/react'
import { useTranslations } from '@shared/i18n'

import s from './new-call-card.module.scss'

export const NewCallCard = () => {
  const t = useTranslations()

  return (
    <Box as="section" className={s.card}>
      <Heading as="h2" margin={0} fontSize="20px" fontWeight="700">
        {t.newCallTitle}
      </Heading>
      <Text color="app.muted">{t.newCallSubtitle}</Text>
      <Box className={s.cardActions}>
        <Button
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
        </Button>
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
        >
          {t.schedule}
        </Button>
      </Box>
    </Box>
  )
}
