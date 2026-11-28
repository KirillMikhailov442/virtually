import { FeaturesSection } from "@widgets/features-section";
import { Hero } from "@widgets/hero";
import { PlatformsSection } from "@widgets/platforms-section";
import { SiteFooter } from "@widgets/site-footer";
import { SiteHeader } from "@widgets/site-header";
import { StartSection } from "@widgets/start-section";

import { TOP_ANCHOR } from "@shared/config";
import { landingMessages, type Locale } from "@shared/i18n";

import styles from "./landing-page.module.scss";

interface LandingPageProps {
  locale: Locale;
}

export function LandingPage({ locale }: LandingPageProps) {
  const messages = landingMessages[locale];

  return (
    <div className={styles.page} id={TOP_ANCHOR.slice(1)}>
      <div className={`${styles.container} ${styles.headerContainer}`}>
        <SiteHeader locale={locale} messages={messages} />
      </div>
      <main className={styles.main}>
        <div className={styles.heroFrame}>
          <div className={styles.container}>
            <Hero messages={messages} />
          </div>
        </div>
        <div>
          <FeaturesSection messages={messages.featureSection} recordingLabel={messages.recording} />
          <div className={styles.ending}>
            <PlatformsSection messages={messages.platformsSection} />
            <StartSection buttonLabel={messages.start} messages={messages.startSection} />
          </div>
        </div>
      </main>
      <SiteFooter contactLabel={messages.footerContact} />
    </div>
  );
}
