import { toaster } from './toaster.const';
import { Box, Toaster as ChakraToaster, Toast } from '@chakra-ui/react';

const getIndicatorColor = (type: string | undefined): string => {
  if (type === 'success') {
    return 'app.accent';
  }

  if (type === 'error') {
    return 'app.danger';
  }

  return 'app.muted';
};

export const Toaster = () => (
  <ChakraToaster toaster={toaster}>
    {(toast) => (
      <Toast.Root
        alignItems="flex-start"
        bg="app.card"
        borderColor="app.line"
        borderRadius="var(--v-radius-control)"
        borderWidth="1px"
        boxShadow="md"
        color="app.fg"
        display="flex"
        gap="10px"
        maxWidth="360px"
        minWidth="260px"
        padding="12px 40px 12px 16px"
        width="auto"
      >
        <Toast.Indicator color={getIndicatorColor(toast.type)} flexShrink="0" />
        <Box flex="1" minWidth="0">
          <Toast.Title fontSize="14px" fontWeight="600">
            {toast.title}
          </Toast.Title>
          {toast.description !== undefined && (
            <Toast.Description color="app.muted" fontSize="13px">
              {toast.description}
            </Toast.Description>
          )}
        </Box>
        <Toast.CloseTrigger />
      </Toast.Root>
    )}
  </ChakraToaster>
);
