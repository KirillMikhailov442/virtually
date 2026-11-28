interface FeatureMessages {
  title: string;
  description: string;
}

interface ChatEntry {
  time: string;
  text: string;
}

export interface ChatPreviewMessages {
  chatTab: string;
  participantsTab: string;
  messages: Record<"melody" | "darrell" | "esther", ChatEntry>;
}

export interface FeatureSectionMessages {
  heading: string;
  chat: FeatureMessages;
  participants: FeatureMessages;
  recording: FeatureMessages;
  roomLabel: string;
  chatPreview: ChatPreviewMessages;
}

interface PlatformMessages {
  name: string;
  description: string;
}

export interface PlatformsSectionMessages {
  heading: string;
  description: string;
  open: string;
  unavailable: string;
  items: Record<"web" | "macos" | "windows" | "linux" | "ios" | "android", PlatformMessages>;
}

export interface StartSectionMessages {
  heading: string;
  description: string;
}

export interface LandingMessages {
  title: string;
  description: string;
  socialImageAlt: string;
  navigation: string;
  features: string;
  download: string;
  signIn: string;
  start: string;
  language: string;
  theme: string;
  heading: string;
  downloadApp: string;
  recording: string;
  meeting: string;
  featureSection: FeatureSectionMessages;
  platformsSection: PlatformsSectionMessages;
  startSection: StartSectionMessages;
  footerContact: string;
}
