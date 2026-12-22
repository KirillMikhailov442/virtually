import Script from "next/script";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import type { Locale } from "@shared/i18n";
import { ChakraProvider, ThemeProvider } from "@app/providers";
import "../../../styles/globals.scss";

interface LandingDocumentProps {
  children: ReactNode;
  locale: Locale;
}

export function LandingDocument({ children, locale }: LandingDocumentProps) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        {process.env.NODE_ENV === "production" && <Script src="/register-pwa.js" strategy="afterInteractive" />}
        <ThemeProvider>
          <ChakraProvider>{children}</ChakraProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
