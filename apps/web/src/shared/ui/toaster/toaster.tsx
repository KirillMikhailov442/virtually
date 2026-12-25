import { toaster } from './toaster.const';
import { Toaster as ChakraToaster, Toast } from '@chakra-ui/react';

export const Toaster = () => (
  <ChakraToaster toaster={toaster}>
    {(toast) => (
      <Toast.Root
        bg="app.card"
        borderColor="app.line"
        borderRadius="var(--v-radius-control)"
        borderWidth="1px"
        boxShadow="md"
        color="app.fg"
        maxWidth="360px"
        padding="12px 16px"
        width="auto"
      >
        <Toast.Title fontSize="14px" fontWeight="600">
          {toast.title}
        </Toast.Title>
        {toast.description !== undefined && (
          <Toast.Description color="app.muted" fontSize="13px">
            {toast.description}
          </Toast.Description>
        )}
        <Toast.CloseTrigger />
      </Toast.Root>
    )}
  </ChakraToaster>
);
