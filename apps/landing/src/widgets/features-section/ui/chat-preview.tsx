import type { ChatPreviewMessages } from "@shared/i18n";

import { CHAT_AUTHORS } from "../model/chat-preview.const";
import styles from "./features-section.module.scss";

interface ChatPreviewProps {
  messages: ChatPreviewMessages;
}

export function ChatPreview({ messages }: ChatPreviewProps) {
  return (
    <div className={styles.chatPreview}>
      <div className={styles.chatTabs}>
        <span>{messages.chatTab}</span>
        <span>{messages.participantsTab}</span>
      </div>
      <ul className={styles.chatList}>
        {CHAT_AUTHORS.map(({ color, id, name }) => {
          const message = messages.messages[id];

          return (
            <li key={id} className={styles.chatEntry}>
              <span className={styles.avatar} data-avatar={color} />
              <div>
                <div className={styles.chatMeta}>
                  <span>{name}</span>
                  <span>{message.time}</span>
                </div>
                <p>{message.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
