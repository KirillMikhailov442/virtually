import { LandingPage } from "@pages/landing";
import { getLandingMetadata } from "@app/layouts";

export const metadata = getLandingMetadata("en");

export default function Page() {
  return <LandingPage locale="en" />;
}
