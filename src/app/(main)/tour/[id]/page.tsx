"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Clock } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { getHotelById, hotels } from "@/lib/mock-data";

const tourPlaces = [
  { name: "Marina Bay Sands", type: "Resort and Hotels", rating: 4.8, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=300", duration: "3 Days" },
  { name: "Gardens by the Bay", type: "Nature & Parks", rating: 4.7, image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=300", duration: "1 Day" },
  { name: "Sentosa Island", type: "Island & Beach", rating: 4.6, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300", duration: "2 Days" },
];

const accommodationTypes = ["All", "Hotel", "Resort", "Villa", "Hostel"];

export default function TourDetailsPage() {
  const params = useParams();
  const [priceRange, setPriceRange] = useState(5000);
  const [tourRating, setTourRating] = useState(4);
  const [accommodation, setAccommodation] = useState("All");

  const hotel = getHotelById(params.id as string) || hotels[0];

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Tour Details" showBack />

      {/* Hero */}
      <div className="relative h-52 rounded-2xl overflow-hidden mb-5">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${hotel.images[0]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="text-xl font-bold leading-tight">{hotel.name}</h2>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-xs bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">{hotel.duration || "5 Days"}</span>
            <div className="flex items-center gap-1">
              <Star size={11} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-semibold">{hotel.rating}</span>
              <span className="text-xs opacity-70">({hotel.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
            <span className="text-sm font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}</span>
            <span className="text-[10px] text-[var(--text-light)]">/tour</span>
          </div>
        </div>
      </div>

      {/* Price Range */}
      <Card variant="elevated" className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold">Price Range</h3>
          <span className="text-xs text-[var(--primary)] font-semibold bg-[var(--primary-light)] px-2 py-0.5 rounded-full">
            $0 – ${priceRange.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={100}
          max={10000}
          step={100}
          value={priceRange}
          onChange={(e) => setPriceRange(parseInt(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[var(--primary)]"
          style={{ background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${(priceRange / 10000) * 100}%, var(--surface-dark) ${(priceRange / 10000) * 100}%, var(--surface-dark) 100%)` }}
        />
        <div className="flex justify-between text-[10px] text-[var(--text-light)] mt-1.5">
          <span>$0</span>
          <span>$10,000</span>
        </div>
      </Card>

      {/* Tour Rating */}
      <Card variant="elevated" className="mb-4">
        <h3 className="text-sm font-bold mb-3">Tour Rating</h3>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => setTourRating(rating)}
              className={cn(
                "flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1 active:scale-95",
                tourRating >= rating
                  ? "bg-[var(--primary)] text-white shadow-sm"
                  : "bg-[var(--surface)] text-[var(--text-secondary)]"
              )}
            >
              <Star size={10} className={tourRating >= rating ? "fill-white" : ""} />
              {rating}
            </button>
          ))}
        </div>
      </Card>

      {/* Accommodation Type */}
      <Card variant="elevated" className="mb-5">
        <h3 className="text-sm font-bold mb-3">Type of Accommodation</h3>
        <div className="flex flex-wrap gap-2">
          {accommodationTypes.map((type) => (
            <button
              key={type}
              onClick={() => setAccommodation(type)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-95",
                accommodation === type
                  ? "bg-[var(--primary)] text-white shadow-sm"
                  : "bg-[var(--surface)] text-[var(--text-secondary)]"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </Card>

      {/* Tour Places */}
      <h3 className="text-sm font-bold mb-3">Recommended Places</h3>
      <div className="space-y-3 mb-6">
        {tourPlaces.map((place) => (
          <Card key={place.name} variant="elevated" padding="none" className="flex overflow-hidden active:scale-[0.98] transition-transform">
            <div
              className="w-20 h-20 flex-shrink-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${place.image})` }}
            />
            <div className="flex-1 p-3">
              <h4 className="text-sm font-semibold">{place.name}</h4>
              <p className="text-[10px] text-[var(--text-light)] mt-0.5">{place.type}</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <Star size={10} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-[10px] font-bold">{place.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={10} className="text-[var(--text-light)]" />
                  <span className="text-[10px] text-[var(--text-light)]">{place.duration}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button size="full">Apply Filters</Button>
    </div>
  );
}
