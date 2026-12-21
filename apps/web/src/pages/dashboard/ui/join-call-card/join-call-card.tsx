import { Box, Button, Heading } from '@chakra-ui/react'
import { useTranslations } from '@shared/i18n'

import s from './join-call-card.module.scss'

export const JoinCallCard = () => {
  const t = useTranslations()

  return (
    <Box as="section" className={s.card}>
      <Heading as="h2" margin={0} fontSize="20px" fontWeight="700">
        {t.joinTitle}
      </Heading>
      <label htmlFor="join-code" className={s.codeLabel}>
        {t.joinCodeLabel}
      </label>
      <Box className={s.joinRow}>
        <input id="join-code" type="text" className={s.codeInput} placeholder={t.joinCodePlaceholder} />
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
          {t.join}
        </Button>
      </Box>
    </Box>
  )
}
