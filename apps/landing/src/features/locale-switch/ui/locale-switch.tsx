import { Button, Group } from "@chakra-ui/react";

import { LOCALE_PATHS, type Locale } from "@shared/i18n";

import styles from "./locale-switch.module.scss";

interface LocaleSwitchProps {
  label: string;
  locale: Locale;
}

export function LocaleSwitch({ label, locale }: LocaleSwitchProps) {
  return (
    <Group aria-label={label} className={styles.switcher} gap="0" role="group">
      {Object.entries(LOCALE_PATHS).map(([language, href]) => (
        <Button key={language} asChild className={styles.option} size="xs" variant="ghost">
          <a aria-current={locale === language ? "page" : undefined} href={href} hrefLang={language} lang={language}>
            {language.toUpperCase()}
          </a>
        </Button>
      ))}
    </Group>
  );
}
