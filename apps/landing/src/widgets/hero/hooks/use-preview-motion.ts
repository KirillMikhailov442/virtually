"use client";

import { PREVIEW_DEVICE_SELECTOR, PREVIEW_ENTRANCE, PREVIEW_MOTION_QUERY } from "../model/preview.const";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";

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
        scope,
      );

      return () => media.revert();
    },
    { scope },
  );
}
