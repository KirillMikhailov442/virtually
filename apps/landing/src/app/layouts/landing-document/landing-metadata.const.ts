import type { Metadata } from "next";

import type { Locale } from "@shared/i18n";

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = { en: "en_US", ru: "ru_RU" };

export const SOCIAL_IMAGE = {
  width: 1200,
  height: 630,
  type: "image/jpeg",
} as const;

const PNG_ICON_SIZES = [16, 32, 48, 192, 512];

export const LANDING_ICONS: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
    ...PNG_ICON_SIZES.map((size) => ({
      url: `/icons/virtually-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
    { url: "/virtually-icon.svg", sizes: "any", type: "image/svg+xml" },
  ],
  apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
};
