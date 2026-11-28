export const PARTICIPANTS = [
  { name: "Melody Onyeocha", shortName: "Melody", initials: "MO", color: "rose" },
  { name: "Darrell Steward", shortName: "Darrell", initials: "DS", color: "amber" },
  { name: "Bessie Cooper", shortName: "Bessie", initials: "BC", color: "coral" },
  { name: "Esther Howard", shortName: "Esther", initials: "EH", color: "green" },
] as const;

export const PHONE_PARTICIPANT_COUNT = 2;
export const PREVIEW_MOTION_QUERY = "(width > 600px) and (prefers-reduced-motion: no-preference)";
export const PREVIEW_DEVICE_SELECTOR = {
  desktop: '[data-preview-device="desktop"]',
  phone: '[data-preview-device="phone"]',
} as const;
export const PREVIEW_ENTRANCE = {
  from: { autoAlpha: 0, y: 44 },
  to: {
    autoAlpha: 1,
    clearProps: "transform",
    duration: 0.85,
    ease: "power2.out",
    y: 0,
  },
  phoneOffset: 0.1,
} as const;
