"use client";

import { SCROLL_REVEAL } from "./scroll-reveal.const";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const { motionQuery, selector, start, tween } = SCROLL_REVEAL;

      media.add(motionQuery, () => {
        const content = scope.current;

        content?.querySelectorAll(selector).forEach((element) => {
          gsap.from(element, {
            ...tween,
            scrollTrigger: { trigger: element, start, once: true },
          });
        });
      });

      return () => media.revert();
    },
    { scope },
  );
}
