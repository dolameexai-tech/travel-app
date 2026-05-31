"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Heart, Star, MapPin } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { hotels, getHotelsByCategory } from "@/lib/mock-data";
import Link from "next/link";

const categories = ["All", "Hotel", "Resort", "Villa", "Hostel"];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const results = useMemo(() => {
    let list = getHotelsByCategory(activeCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((h) => h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q));
    }
    return list;
  }, [activeCategory, searchQuery]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  return (
    <div className="pt-6 pb-4 page-transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Explore</h1>
        <span className="text-sm text-[var(--text-light)]">{results.length} stays</span>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-[var(--surface)] rounded-xl">
          <Search size={16} className="text-[var(--text-light)] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm flex-1 focus:outline-none"
          />
        </div>
        <button className="w-11 h-11 bg-[var(--primary)] rounded-xl flex items-center justify-center flex-shrink-0">
          <SlidersHorizontal size={18} className="text-white" />
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0",
              activeCategory === cat
                ? "bg-[var(--primary)] text-white shadow-md"
                : "bg-[var(--surface)] text-[var(--text-secondary)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3">
        {results.map((hotel) => (
          <Link key={hotel.id} href={`/hotel/${hotel.id}`}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform">
              <div className="relative h-36">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${hotel.images[0]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <button
                  onClick={(e) => { e.preventDefault(); toggleFav(hotel.id); }}
                  className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center"
                >
                  <Heart size={12} className={favorites.includes(hotel.id) ? "fill-red-500 text-red-500" : "text-[var(--text-light)]"} />
                </button>
                <div className="absolute bottom-2 left-2">
                  <div className="flex items-center gap-1 bg-white/90 px-1.5 py-0.5 rounded-full">
                    <Star size={9} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] font-bold">{hotel.rating}</span>
                  </div>
                </div>
              </div>
              <div className="p-2.5">
                <h3 className="font-bold text-xs text-[var(--text-primary)] line-clamp-1">{hotel.name}</h3>
                <div className="flex items-center gap-0.5 mt-0.5">
                  <MapPin size={9} className="text-[var(--text-light)]" />
                  <span className="text-[10px] text-[var(--text-light)] line-clamp-1">{hotel.location}</span>
                </div>
                <p className="text-xs font-bold text-[var(--primary)] mt-1.5">{formatCurrency(hotel.price)}<span className="text-[9px] font-normal text-[var(--text-light)]">/night</span></p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
