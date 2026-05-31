"use client";

import { useRouter } from "next/navigation";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { ArrowRight } from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <MobileLayout noPadding className="relative overflow-hidden bg-white">
      {/* Full-screen background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800)" }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/60" />

      {/* Top: Logo */}
      <div className="relative z-10 pt-16 px-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">T</span>
          </div>
          <span className="text-white/90 text-sm font-semibold tracking-widest uppercase">Traveler</span>
        </div>
      </div>

      {/* Bottom: Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-8 pb-14">
        <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3">Begin your journey</p>
        <h1 className="text-4xl font-bold text-white leading-tight mb-2">
          Find the places
        </h1>
        <h1 className="text-4xl font-bold text-white italic leading-tight mb-4">
          worth the journey.
        </h1>
        <p className="text-white/70 text-sm leading-relaxed mb-8">
          A curated atlas of stays — caldera caves, jungle villas, alpine cabins.
        </p>

        {/* Progress dots */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-8 h-1.5 bg-white rounded-full" />
            <div className="w-2 h-1.5 bg-white/30 rounded-full" />
            <div className="w-2 h-1.5 bg-white/30 rounded-full" />
          </div>

          {/* Next button */}
          <button
            onClick={() => router.push("/tour")}
            className="flex items-center gap-2 bg-white text-[var(--primary)] px-6 py-3 rounded-full font-semibold text-sm shadow-lg active:scale-95 transition-transform"
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
