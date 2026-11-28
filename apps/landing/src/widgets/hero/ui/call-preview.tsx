import { Mic, PhoneOff, Video } from "lucide-react";

import { SITE_NAME } from "@shared/config";

import { PARTICIPANTS, PHONE_PARTICIPANT_COUNT } from "../model/preview.const";
import { AnimatedPreview } from "./animated-preview";
import styles from "./call-preview.module.scss";

interface CallPreviewProps {
  meeting: string;
  recording: string;
}

export function CallPreview({ meeting, recording }: CallPreviewProps) {
  return (
    <AnimatedPreview>
      <div className={styles.desktop} data-preview-device="desktop">
        <div className={styles.browser}>
          <div className={styles.windowDots}>
            <span />
            <span />
            <span />
          </div>
          <span className={styles.address}>{SITE_NAME}.app</span>
        </div>
        <div className={styles.desktopContent}>
          <div className={styles.meeting}>
            <span>{meeting}</span>
            <span className={styles.recording}>{recording}</span>
          </div>
          <div className={styles.grid}>
            {PARTICIPANTS.map(({ color, initials, name }) => (
              <div key={initials} className={styles.tile} data-color={color}>
                <span className={styles.avatar}>{initials}</span>
                <span className={styles.more}>···</span>
                <span className={styles.name}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.phone} data-preview-device="phone">
        <div className={styles.phoneMeeting}>{meeting}</div>
        <span className={styles.recording}>{recording}</span>
        <div className={styles.phoneGrid}>
          {PARTICIPANTS.slice(0, PHONE_PARTICIPANT_COUNT).map(({ color, initials, shortName }) => (
            <div key={initials} className={styles.tile} data-color={color}>
              <span className={styles.avatar}>{initials}</span>
              <span className={styles.name}>{shortName}</span>
            </div>
          ))}
        </div>
        <div className={styles.callControls}>
          <span>
            <Mic />
          </span>
          <span>
            <Video />
          </span>
          <span>
            <PhoneOff />
          </span>
        </div>
      </div>
    </AnimatedPreview>
  );
}
