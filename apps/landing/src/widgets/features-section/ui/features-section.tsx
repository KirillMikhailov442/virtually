import { Badge } from "@chakra-ui/react";

import { FEATURES_ID } from "@shared/config";
import type { FeatureSectionMessages } from "@shared/i18n";

import { ROOM_AVATAR_COLORS } from "../model/chat-preview.const";
import { ChatPreview } from "./chat-preview";
import { FeatureCard } from "./feature-card";
import styles from "./features-section.module.scss";

interface FeaturesSectionProps {
  messages: FeatureSectionMessages;
  recordingLabel: string;
}

const FEATURES_HEADING_ID = "features-heading";

export function FeaturesSection({ messages, recordingLabel }: FeaturesSectionProps) {
  return (
    <section aria-labelledby={FEATURES_HEADING_ID} className={styles.section} id={FEATURES_ID}>
      <h2 className={styles.heading} id={FEATURES_HEADING_ID}>
        {messages.heading}
      </h2>
      <div className={styles.grid}>
        <FeatureCard {...messages.chat} variant="chat">
          <ChatPreview messages={messages.chatPreview} />
        </FeatureCard>
        <FeatureCard {...messages.participants} variant="participants">
          <div className={styles.roomPreview}>
            <div className={styles.roomAvatars}>
              {ROOM_AVATAR_COLORS.map((color) => (
                <span key={color} className={styles.avatar} data-avatar={color} />
              ))}
            </div>
            <span>{messages.roomLabel}</span>
          </div>
        </FeatureCard>
        <FeatureCard {...messages.recording} variant="recording">
          <div className={styles.recordingPreview}>
            <Badge className={styles.recordingBadge} variant="outline">
              {recordingLabel}
            </Badge>
            <span className={styles.recordingDot} />
          </div>
        </FeatureCard>
      </div>
    </section>
  );
}
