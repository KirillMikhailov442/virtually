import type { ReactNode } from "react";

import { LandingDocument } from "@app/layouts";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return <LandingDocument locale="en">{children}</LandingDocument>;
}
