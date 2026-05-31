"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, MapPin, Clock, DollarSign } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { getHotelById, hotels } from "@/lib/mock-data";

const tourPlaces = [
  { name: "Marina Bay Sands", type: "Resort and Hotels", rating: 4.8, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=300", duration: "3 Days" },
  { name: "Gardens by the Bay", type: "Nature & Parks", rating: 4.7, image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=300", duration: "1 Day" },
  { name: "Sentosa Island", type: "Island & Beach", rating: 4.6, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300", duration: "2 Days" },
];

export default function TourDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [tourRating, setTourRating] = useState(4);
  const [accommodation, setAccommodation] = useState("All");

  const hotel = getHotelById(params.id as string) || hotels[0];

  const accommodationTypes = ["All", "Hotel", "Resort", "Villa", "Hostel"];

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Tour Details" showBack />

      {/* Hero card */}
      <div
       
       
        className="relative h-48 rounded-[var(--radius-xl)] overflow-hidden mb-6"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${hotel.images[0]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="text-lg font-bold">{hotel.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm opacity-80">{hotel.duration || "5 Days"}</span>
            <span className="text-sm opacity-80">|</span>
            <span className="text-sm opacity-80">{hotel.reviewCount} Reviews</span>
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}</span>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Card variant="elevated" className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold">Price Range</h3>
            <span className="text-xs text-[var(--primary)] font-semibold">
              ${priceRange[0]} - ${priceRange[1]}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={10000}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full h-1.5 bg-[var(--surface)] rounded-full appearance-none cursor-pointer accent-[var(--primary)]"
          />
          <div className="flex justify-between text-[10px] text-[var(--text-light)] mt-1">
            <span>$0</span>
            <span>$10,000</span>
          </div>
        </Card>
      </div>

      {/* Tour Rating */}
      <div>
        <Card variant="elevated" className="mb-4">
          <h3 className="text-sm font-bold mb-3">Tour Rating</h3>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => setTourRating(rating)}
                className={cn(
                  "flex-1 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all flex items-center justify-center gap-1",
                  tourRating >= rating
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--surface)] text-[var(--text-secondary)]"
                )}
              >
                <Star size={12} className={tourRating >= rating ? "fill-white" : ""} />
                {rating}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Accommodation Type */}
      <div>
        <Card variant="elevated" className="mb-4">
          <h3 className="text-sm font-bold mb-3">Type of Accommodation</h3>
          <div className="flex flex-wrap gap-2">
            {accommodationTypes.map((type) => (
              <button
                key={type}
                onClick={() => setAccommodation(type)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium transition-all",
                  accommodation === type
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--surface)] text-[var(--text-secondary)]"
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Tour Places */}
      <div>
        <h3 className="text-sm font-bold mb-3">Recommended Places</h3>
        <div className="space-y-3 mb-6">
          {tourPlaces.map((place, i) => (
            <div
              key={place.name}
             
             
             
            >
              <Card variant="elevated" padding="none" className="flex overflow-hidden">
                <div className="w-20 h-20 flex-shrink-0">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${place.image})` }}
                  />
                </div>
                <div className="flex-1 p-3">
                  <h4 className="text-sm font-semibold">{place.name}</h4>
                  <p className="text-[10px] text-[var(--text-light)]">{place.type}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-0.5">
                      <Star size={10} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-[10px] font-semibold">{place.rating}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Clock size={10} className="text-[var(--text-light)]" />
                      <span className="text-[10px] text-[var(--text-light)]">{place.duration}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <Button size="full">Apply</Button>
    </div>
  );
}
