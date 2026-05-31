"use client";

import { useRouter } from "next/navigation";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { ArrowRight } from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <MobileLayout noPadding className="relative overflow-hidden">
      {/* Wave background */}
      <div className="absolute inset-0 wave-bg" />

      {/* Decorative waves */}
      <svg className="absolute top-0 right-0 w-[70%] h-full opacity-40" viewBox="0 0 400 800" fill="none">
        <path d="M200 0C300 200 100 400 300 600C400 700 350 800 400 800V0H200Z" fill="rgba(45,159,111,0.15)" />
      </svg>
      <svg className="absolute top-0 right-0 w-[50%] h-full opacity-30" viewBox="0 0 400 800" fill="none">
        <path d="M300 0C400 150 200 350 350 550C400 650 380 800 400 800V0H300Z" fill="rgba(45,159,111,0.12)" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
        <h1 className="text-5xl font-bold text-[var(--text-primary)] italic mb-4">
          Welcome
        </h1>
        <p className="text-[var(--text-secondary)] text-center text-sm max-w-[250px]">
          Discover amazing destinations around the world
        </p>
      </div>

      {/* Next button */}
      <button
        onClick={() => router.push("/tour")}
        className="absolute bottom-12 right-8 z-10 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
      >
        <ArrowRight size={22} className="text-[var(--primary)]" />
      </button>
    </MobileLayout>
  );
}
