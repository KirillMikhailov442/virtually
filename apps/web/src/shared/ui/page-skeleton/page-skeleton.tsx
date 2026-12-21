import { Box, HStack, Skeleton, SkeletonText } from '@chakra-ui/react'

import s from './page-skeleton.module.scss'

export const PageSkeleton = () => {
  return (
    <Box className={s.skeleton} aria-busy="true" aria-live="polite">
      <Skeleton height="36px" width="220px" />
      <HStack gap="16px" align="stretch">
        <Skeleton height="120px" flex="1" />
        <Skeleton height="120px" flex="1" />
      </HStack>
      <Skeleton height="52px" width="100%" />
      <SkeletonText noOfLines={4} gap="12px" width="100%" />
    </Box>
  )
}
