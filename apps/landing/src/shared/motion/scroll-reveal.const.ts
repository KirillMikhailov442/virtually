export const SCROLL_REVEAL = {
  selector: "[data-scroll-reveal]",
  motionQuery: "(prefers-reduced-motion: no-preference)",
  start: "clamp(top 94%)",
  tween: {
    opacity: 0,
    y: 24,
    duration: 0.65,
    ease: "power2.out",
    clearProps: "opacity,transform",
  },
} as const;
