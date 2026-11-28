import { Button } from "@chakra-ui/react";

import { PRODUCT_PATH } from "@shared/config";
import type { LandingMessages } from "@shared/i18n";

import { CallPreview } from "./call-preview";
import styles from "./hero.module.scss";

interface HeroProps {
  messages: LandingMessages;
}

export function Hero({ messages }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <h1 className={styles.heading} id="hero-heading">
        {messages.heading}
      </h1>
      <p className={styles.description}>{messages.description}</p>

      <div className={styles.actions}>
        <Button asChild className={styles.primary}>
          <a href={PRODUCT_PATH}>{messages.start}</a>
        </Button>
        <Button asChild className={styles.secondary}>
          <a href={PRODUCT_PATH}>{messages.downloadApp}</a>
        </Button>
      </div>

      <CallPreview meeting={messages.meeting} recording={messages.recording} />
    </section>
  );
}
