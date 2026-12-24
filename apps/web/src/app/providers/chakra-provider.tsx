import { ChakraProvider as ChakraSystemProvider } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { webSystem } from '@shared/theme';

interface ChakraProviderProps {
  children: ReactNode;
}

export const ChakraProvider = ({ children }: ChakraProviderProps) => {
  return <ChakraSystemProvider value={webSystem}>{children}</ChakraSystemProvider>;
};
