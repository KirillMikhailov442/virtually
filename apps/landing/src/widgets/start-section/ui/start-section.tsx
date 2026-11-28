import { Button } from "@chakra-ui/react";

import { PRODUCT_PATH } from "@shared/config";
import type { StartSectionMessages } from "@shared/i18n";
import { ScrollRevealSection } from "@shared/motion";

import styles from "./start-section.module.scss";

interface StartSectionProps {
  buttonLabel: string;
  messages: StartSectionMessages;
}

const START_SECTION_ID = "start";
const START_HEADING_ID = "start-heading";

export function StartSection({ buttonLabel, messages }: StartSectionProps) {
  return (
    <ScrollRevealSection className={styles.section} headingId={START_HEADING_ID} id={START_SECTION_ID}>
      <div className={styles.panel} data-scroll-reveal>
        <div className={styles.copy}>
          <h2 className={styles.heading} id={START_HEADING_ID}>
            {messages.heading}
          </h2>
          <p className={styles.description}>{messages.description}</p>
        </div>
        <Button asChild className={styles.cta}>
          <a href={PRODUCT_PATH}>{buttonLabel}</a>
        </Button>
      </div>
    </ScrollRevealSection>
  );
}
