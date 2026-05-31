"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { Palmtree } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 2500);
    const timer2 = setTimeout(() => router.push("/welcome"), 3200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [router]);

  return (
    <MobileLayout className="flex items-center justify-center bg-gradient-to-b from-white to-[var(--primary-light)]">
      <div
       
       
       
        className="flex flex-col items-center gap-5"
      >
        {/* Animated ring */}
        <div className="relative">
          <div
           
           
           
            className="w-32 h-32 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-full flex items-center justify-center shadow-lg"
          >
            <Palmtree size={60} className="text-white" />
          </div>
          {/* Pulse ring */}
          <div
           
           
           
            className="absolute inset-0 rounded-full border-2 border-[var(--primary)]"
          />
        </div>

        {/* App name */}
        <h1
         
         
         
          className="text-4xl font-extrabold tracking-[6px] text-[var(--primary)]"
        >
          TRAVELER
        </h1>

        <p
         
         
         
          className="text-sm text-[var(--text-secondary)]"
        >
          Explore the world with ease
        </p>

        {/* Loading dots */}
        <div
         
         
         
          className="flex gap-2 mt-4"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
             
             
              className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]"
            />
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
