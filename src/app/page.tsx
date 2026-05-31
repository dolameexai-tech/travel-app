"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { Palmtree } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [phase, setPhase] = useState(0); // 0=show, 1=fade

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2200);
    const t2 = setTimeout(() => router.push("/welcome"), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [router]);

  return (
    <MobileLayout
      noPadding
      className={`flex items-center justify-center bg-gradient-to-b from-[var(--primary-light)] via-white to-white transition-opacity duration-600 ${phase === 1 ? "opacity-0" : "opacity-100"}`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--primary)]/10 rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[var(--primary)]/8 rounded-full" />
      </div>

      <div className="flex flex-col items-center gap-6 relative z-10">
        {/* Logo circle */}
        <div className="relative">
          <div className="w-28 h-28 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-[32px] flex items-center justify-center shadow-xl">
            <Palmtree size={56} className="text-white" />
          </div>
          {/* Outer ring pulse */}
          <div className="absolute -inset-3 rounded-[40px] border-2 border-[var(--primary)]/30 animate-ping" style={{ animationDuration: "2s" }} />
        </div>

        {/* App name */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-[6px] text-[var(--primary)]">
            TRAVELER
          </h1>
          <p className="text-xs text-[var(--text-light)] mt-2 tracking-widest uppercase">
            Explore · Discover · Experience
          </p>
        </div>

        {/* Loading bar */}
        <div className="w-32 h-1 bg-[var(--surface)] rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] rounded-full"
            style={{
              animation: "loadingBar 2.2s ease-out forwards",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes loadingBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </MobileLayout>
  );
}
