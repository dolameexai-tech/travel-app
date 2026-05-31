"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { HotelCard } from "@/components/features/hotel-card";
import { cn } from "@/lib/utils";

const categories = ["All", "Hotels", "Resorts", "Villas", "Hostels"];

const allDestinations = [
  { id: "1", name: "Bermuda Triangle", location: "Atlantic Ocean", price: 1200, rating: 4.8, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400" },
  { id: "2", name: "Bali Paradise", location: "Indonesia", price: 850, rating: 4.9, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { id: "3", name: "Swiss Alps", location: "Switzerland", price: 2100, rating: 4.7, image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400" },
  { id: "4", name: "The River Front Resort", location: "New York, US", price: 145, rating: 4.5, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400" },
  { id: "5", name: "Grand Palace Hotel", location: "Bangkok, TH", price: 230, rating: 4.6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400" },
  { id: "6", name: "Marina Bay Sands", location: "Singapore", price: 450, rating: 4.8, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400" },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="pt-6 page-transition">
      <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Explore</h1>

      {/* Search */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[var(--surface)] rounded-[var(--radius-lg)]">
          <Search size={18} className="text-[var(--text-light)]" />
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm flex-1 focus:outline-none"
          />
        </div>
        <button className="w-12 h-12 bg-[var(--primary)] rounded-[var(--radius-md)] flex items-center justify-center">
          <SlidersHorizontal size={18} className="text-white" />
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all",
              activeCategory === cat
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface)] text-[var(--text-secondary)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3">
        {allDestinations.map((dest) => (
          <HotelCard key={dest.id} {...dest} variant="vertical" />
        ))}
      </div>
    </div>
  );
}
