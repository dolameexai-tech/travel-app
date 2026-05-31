"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mountain, Car, Globe, ArrowRight } from "lucide-react";

const slides = [
  {
    icon: Mountain,
    title: "Explore Destinations",
    description: "Discover the places for your trip in the world and feel great.",
    color: "#E8F5EE",
  },
  {
    icon: Car,
    title: "Choose a Destination",
    description: "Select a place for your trip easily and know the exact cost of the tour.",
    color: "#E3F0E8",
  },
  {
    icon: Globe,
    title: "Fly to Destination",
    description: "Finally, get ready for the tour and go to your desire destination.",
    color: "#DCE8E0",
  },
];

export function OnboardingSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push("/register");
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center">
      <div className="w-32 h-32 rounded-full flex items-center justify-center mb-8" style={{ backgroundColor: slide.color }}>
        <slide.icon size={64} className="text-[var(--primary)]" />
      </div>

      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-3">{slide.title}</h2>
      <p className="text-sm text-[var(--text-secondary)] max-w-[280px] leading-relaxed">{slide.description}</p>

      {/* Dot indicators */}
      <div className="flex gap-2 mt-8 mb-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300",
              index === currentSlide ? "w-8 bg-[var(--primary)]" : "w-2.5 bg-[var(--surface-dark)]"
            )}
          />
        ))}
      </div>

      <Button size="full" onClick={handleNext} className="gap-2">
        {currentSlide < slides.length - 1 ? (
          <>
            Next <ArrowRight size={18} />
          </>
        ) : (
          "Get Started"
        )}
      </Button>

      {currentSlide < slides.length - 1 && (
        <button
          onClick={() => router.push("/register")}
          className="mt-4 text-sm text-[var(--text-light)] hover:text-[var(--text-secondary)]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
