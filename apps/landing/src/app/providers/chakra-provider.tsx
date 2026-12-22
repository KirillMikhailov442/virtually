"use client";

import { ChakraProvider as ChakraSystemProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { landingSystem } from "@shared/theme";

interface ChakraProviderProps {
  children: ReactNode;
}

export function ChakraProvider({ children }: ChakraProviderProps) {
  return <ChakraSystemProvider value={landingSystem}>{children}</ChakraSystemProvider>;
}
