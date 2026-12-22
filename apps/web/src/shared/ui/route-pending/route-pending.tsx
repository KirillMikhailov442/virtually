import { Box, Spinner } from '@chakra-ui/react';

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`;

export const RoutePending = () => {
  return (
    <Box
      alignItems="center"
      aria-busy="true"
      aria-live="polite"
      bg="app.bg"
      color="app.fg"
      display="flex"
      flexDirection="column"
      gap="16px"
      justifyContent="center"
      minHeight="100vh"
    >
      <img alt="Virtually" height={40} src={LOGO_SRC} width={40} />
      <Spinner color="app.accent" size="lg" />
    </Box>
  );
};
