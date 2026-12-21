import type { ReactNode } from 'react'
import { Box, Heading, Text } from '@chakra-ui/react'

import s from './empty-calls.module.scss'

interface IEmptyCallsProps {
  illustration: ReactNode
  title: string
  description: string
  action: ReactNode
}

export const EmptyCalls = ({ illustration, title, description, action }: IEmptyCallsProps) => {
  return (
    <Box as="section" className={s.state}>
      <Box className={s.illustration} aria-hidden="true">
        {illustration}
      </Box>
      <Heading as="h2" margin={0} fontSize="20px" fontWeight="700">
        {title}
      </Heading>
      <Text margin={0} color="app.muted" maxWidth="420px">
        {description}
      </Text>
      {action}
    </Box>
  )
}
