import { Box, Spinner } from '@chakra-ui/react'

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`

export const RoutePending = () => {
  return (
    <Box
      aria-busy="true"
      aria-live="polite"
      minHeight="100vh"
      bg="app.bg"
      color="app.fg"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap="16px"
    >
      <img src={LOGO_SRC} width={40} height={40} alt="Virtually" />
      <Spinner size="lg" color="app.accent" />
    </Box>
  )
}
