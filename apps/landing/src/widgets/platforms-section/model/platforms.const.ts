import { Apple, Bot, Globe, Grid2X2, Smartphone, SquareTerminal } from "lucide-react";

import { PRODUCT_PATH } from "@shared/config";

export const PLATFORMS = [
  { id: "web", Icon: Globe, href: PRODUCT_PATH },
  { id: "macos", Icon: Apple, href: null },
  { id: "windows", Icon: Grid2X2, href: null },
  { id: "linux", Icon: SquareTerminal, href: null },
  { id: "ios", Icon: Smartphone, href: null },
  { id: "android", Icon: Bot, href: null },
] as const;
