import { Badge, Button } from "@chakra-ui/react";

import { PLATFORMS_ID } from "@shared/config";
import type { PlatformsSectionMessages } from "@shared/i18n";
import { ScrollRevealSection } from "@shared/motion";

import { PLATFORMS } from "../model/platforms.const";
import styles from "./platforms-section.module.scss";

interface PlatformsSectionProps {
  messages: PlatformsSectionMessages;
}

const PLATFORMS_HEADING_ID = "platforms-heading";

export function PlatformsSection({ messages }: PlatformsSectionProps) {
  return (
    <ScrollRevealSection className={styles.section} headingId={PLATFORMS_HEADING_ID} id={PLATFORMS_ID}>
      <div className={styles.intro} data-scroll-reveal>
        <h2 className={styles.heading} id={PLATFORMS_HEADING_ID}>
          {messages.heading}
        </h2>
        <p className={styles.description}>{messages.description}</p>
      </div>
      <ul className={styles.list}>
        {PLATFORMS.map(({ href, Icon, id }) => {
          const { description, name } = messages.items[id];

          return (
            <li key={id} className={styles.row} data-platform={id} data-scroll-reveal>
              <span className={styles.icon}>
                <Icon aria-hidden="true" />
              </span>
              <div className={styles.copy}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.detail}>{description}</p>
              </div>
              {href !== null ? (
                <Button asChild className={styles.open} size="sm">
                  <a href={href}>{messages.open}</a>
                </Button>
              ) : (
                <Badge className={styles.status} variant="outline">
                  {messages.unavailable}
                </Badge>
              )}
            </li>
          );
        })}
      </ul>
    </ScrollRevealSection>
  );
}
