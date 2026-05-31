"use client";

import { MobileLayout } from "@/components/layout/mobile-layout";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileLayout>
      <div className="pb-20">{children}</div>
      <BottomTabBar />
    </MobileLayout>
  );
}
