import { getLandingMetadata } from "@app/layouts";

import { LandingPage } from "@pages/landing";

export const metadata = getLandingMetadata("en");

export default function Page() {
  return <LandingPage locale="en" />;
}
