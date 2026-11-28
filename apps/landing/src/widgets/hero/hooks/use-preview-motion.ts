"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { PREVIEW_DEVICE_SELECTOR, PREVIEW_ENTRANCE, PREVIEW_MOTION_QUERY } from "../model/preview.const";

gsap.registerPlugin(useGSAP);

export function usePreviewMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        PREVIEW_MOTION_QUERY,
        () => {
          const { from, to, phoneOffset } = PREVIEW_ENTRANCE;

          gsap
            .timeline({ defaults: to })
            .fromTo(PREVIEW_DEVICE_SELECTOR.desktop, from, {})
            .fromTo(PREVIEW_DEVICE_SELECTOR.phone, from, {}, phoneOffset);
        },
        scope
      );

      return () => media.revert();
    },
    { scope }
  );
}
