import { getLandingMetadata } from "@app/layouts";

import { LandingPage } from "@pages/landing";

export const metadata = getLandingMetadata("ru");

export default function Page() {
  return <LandingPage locale="ru" />;
}
