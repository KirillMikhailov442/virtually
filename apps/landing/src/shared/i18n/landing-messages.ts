import en from "./messages/en.json";
import ru from "./messages/ru.json";
import type { LandingMessages, Locale } from "./types";

export const landingMessages: Record<Locale, LandingMessages> = { en, ru };
