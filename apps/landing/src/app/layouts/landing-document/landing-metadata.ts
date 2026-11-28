import type { Metadata } from "next";

import { SITE_NAME } from "@shared/config";
import { landingMessages, LOCALE_PATHS, type Locale } from "@shared/i18n";

import { LANDING_ICONS, OPEN_GRAPH_LOCALES, SOCIAL_IMAGE } from "./landing-metadata.const";

function getSiteOrigin(): URL | undefined {
  const value = process.env.SITE_ORIGIN?.trim();

  if (value === undefined || value === "") {
    return undefined;
  }

  const origin = URL.parse(value);

  if (
    origin === null ||
    (origin.protocol !== "https:" && origin.protocol !== "http:") ||
    origin.pathname !== "/" ||
    origin.search !== "" ||
    origin.hash !== "" ||
    origin.username !== "" ||
    origin.password !== ""
  ) {
    throw new Error("SITE_ORIGIN must be an HTTP(S) origin without a path, query, fragment, or credentials.");
  }

  return origin;
}

export function getLandingMetadata(locale: Locale): Metadata {
  const { description, socialImageAlt, title } = landingMessages[locale];
  const canonical = LOCALE_PATHS[locale];
  const currentGraphLocale = OPEN_GRAPH_LOCALES[locale];
  const origin = getSiteOrigin();
  const socialImage =
    origin === undefined ? undefined : { ...SOCIAL_IMAGE, url: `/social/virtually-${locale}.jpg`, alt: socialImageAlt };

  return {
    metadataBase: origin,
    title,
    description,
    applicationName: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: LANDING_ICONS,
    manifest: `${canonical}manifest.webmanifest`,
    alternates:
      origin === undefined ? undefined : { canonical, languages: { ...LOCALE_PATHS, "x-default": LOCALE_PATHS.en } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: origin === undefined ? undefined : canonical,
      locale: currentGraphLocale,
      alternateLocale: Object.values(OPEN_GRAPH_LOCALES).filter((value) => value !== currentGraphLocale),
      images: socialImage === undefined ? undefined : [socialImage],
    },
    twitter: {
      card: socialImage === undefined ? "summary" : "summary_large_image",
      title,
      description,
      images: socialImage === undefined ? undefined : [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}
