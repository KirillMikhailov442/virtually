import { Button } from "@chakra-ui/react";

import { LocaleSwitch } from "@features/locale-switch";
import { ThemeSwitch } from "@features/theme-switch";

import { FEATURES_ANCHOR, PLATFORMS_ANCHOR, PRODUCT_PATH, SITE_NAME, TOP_ANCHOR } from "@shared/config";
import type { LandingMessages, Locale } from "@shared/i18n";

import { MobileMenu } from "./mobile-menu";
import styles from "./site-header.module.scss";

interface SiteHeaderProps {
  locale: Locale;
  messages: LandingMessages;
}

export function SiteHeader({ locale, messages }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href={TOP_ANCHOR}>
        <span aria-hidden="true" className={styles.mark} />
        {SITE_NAME}
      </a>

      <nav aria-label={messages.navigation} className={styles.nav}>
        <a href={FEATURES_ANCHOR}>{messages.features}</a>
        <a href={PLATFORMS_ANCHOR}>{messages.download}</a>
      </nav>

      <div className={styles.actions}>
        <LocaleSwitch label={messages.language} locale={locale} />
        <ThemeSwitch label={messages.theme} />
        <Button asChild className={styles.signIn} variant="ghost">
          <a href={PRODUCT_PATH}>{messages.signIn}</a>
        </Button>
        <Button asChild className={styles.start}>
          <a href={PRODUCT_PATH}>{messages.start}</a>
        </Button>
        <div className={styles.mobileMenu}>
          <MobileMenu messages={messages} />
        </div>
      </div>
    </header>
  );
}
