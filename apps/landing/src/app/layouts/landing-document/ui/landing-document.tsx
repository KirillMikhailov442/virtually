import type { ReactNode } from "react";

import "@fontsource-variable/inter/wght.css";

import { ChakraProvider, ThemeProvider } from "@app/providers";

import type { Locale } from "@shared/i18n";

import "../../../styles/globals.scss";

interface LandingDocumentProps {
  children: ReactNode;
  locale: Locale;
}

export function LandingDocument({ children, locale }: LandingDocumentProps) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <ChakraProvider>{children}</ChakraProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
