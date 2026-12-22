import { LandingPage } from "@pages/landing";
import { getLandingMetadata } from "@app/layouts";

export const metadata = getLandingMetadata("ru");

export default function Page() {
  return <LandingPage locale="ru" />;
}
