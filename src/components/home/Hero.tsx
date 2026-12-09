"use client";

import { useEffect } from "react";
import { LandingStudio } from "@/components/home/landing/LandingLayouts";
import { LandingMobileStudio } from "@/components/home/landing/LandingMobileStudio";
import { resetStudioUnveil } from "@/components/home/landing/StudioStageEnter";

/** Studio landing — phone + desktop */
export function Hero() {
  useEffect(() => {
    return () => {
      resetStudioUnveil();
    };
  }, []);

  return (
    <>
      <LandingMobileStudio />
      <LandingStudio />
    </>
  );
}
