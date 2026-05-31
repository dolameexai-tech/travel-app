"use client";

import { MobileLayout } from "@/components/layout/mobile-layout";
import { OnboardingSlider } from "@/components/features/onboarding-slider";

export default function OnboardingTourPage() {
  return (
    <MobileLayout noPadding>
      <OnboardingSlider />
    </MobileLayout>
  );
}
