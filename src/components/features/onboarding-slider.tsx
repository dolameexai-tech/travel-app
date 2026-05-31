"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    eyebrow: "Discover",
    title: "Sleep where\nthe water",
    titleItalic: "meets the sky.",
    description: "Hand-picked homes and hideaways, vetted for the view and the welcome.",
  },
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    eyebrow: "Explore",
    title: "Immerse in\nculture and",
    titleItalic: "local life.",
    description: "From rice terraces to ancient temples — experiences you'll never forget.",
  },
  {
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800",
    eyebrow: "Go",
    title: "Plan it all\nin one",
    titleItalic: "quiet place.",
    description: "From first spark to day-by-day itinerary — your whole trip, beautifully kept.",
  },
];

export function OnboardingSlider() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const goNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push("/register");
    }
  };

  const slide = slides[current];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

      {/* Top: Skip */}
      <div className="absolute top-14 right-6 z-10">
        <button
          onClick={() => router.push("/register")}
          className="text-white/70 text-sm font-medium bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full"
        >
          Skip
        </button>
      </div>

      {/* Bottom: Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-8 pb-14">
        <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3">{slide.eyebrow}</p>
        <h2 className="text-4xl font-bold text-white leading-tight whitespace-pre-line">
          {slide.title}
        </h2>
        <h2 className="text-4xl font-bold text-white italic leading-tight mb-4">
          {slide.titleItalic}
        </h2>
        <p className="text-white/70 text-sm leading-relaxed mb-8">
          {slide.description}
        </p>

        <div className="flex items-center justify-between">
          {/* Dot indicators */}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === current ? "w-8 bg-white" : "w-2 bg-white/30"
                )}
              />
            ))}
          </div>

          {/* Next / Begin button */}
          <button
            onClick={goNext}
            className="flex items-center gap-2 bg-white text-[var(--primary)] px-6 py-3 rounded-full font-semibold text-sm shadow-lg active:scale-95 transition-transform"
          >
            {current < slides.length - 1 ? (
              <><ArrowRight size={16} /> Next</>
            ) : (
              <><ArrowRight size={16} /> Begin</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
