"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { MapPin, Calendar, ChevronDown, SlidersHorizontal, Star, Search, Heart } from "lucide-react";
import { hotels, searchHotels } from "@/lib/mock-data";
import Link from "next/link";

const classOptions = ["Economy", "Premium Economy", "Business", "First"];

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedClass, setSelectedClass] = useState("Economy");
  const [showClassDropdown, setShowClassDropdown] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  const results = useMemo(() => searchHotels(query), [query]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Search Hotels" showBack />

      {/* Search input */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-[var(--surface)] rounded-xl">
          <Search size={16} className="text-[var(--text-light)] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search destinations, hotels..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent text-sm flex-1 focus:outline-none text-[var(--text-primary)]"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "w-11 h-11 rounded-xl flex items-center justify-center transition-all flex-shrink-0",
            showFilters ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--text-secondary)]"
          )}
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card variant="elevated" className="mb-4">
          {/* Dates */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1">
              <label className="text-[10px] text-[var(--text-light)] font-semibold uppercase mb-1 block">Check In</label>
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[var(--surface)] rounded-lg">
                <Calendar size={14} className="text-[var(--primary)]" />
                <span className="text-xs font-medium">Sat, 12 Jun</span>
              </div>
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-[var(--text-light)] font-semibold uppercase mb-1 block">Check Out</label>
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[var(--surface)] rounded-lg">
                <Calendar size={14} className="text-[var(--primary)]" />
                <span className="text-xs font-medium">Sun, 13 Jun</span>
              </div>
            </div>
          </div>

          {/* Class */}
          <div className="relative mb-3">
            <label className="text-[10px] text-[var(--text-light)] font-semibold uppercase mb-1 block">Class</label>
            <button
              onClick={() => setShowClassDropdown(!showClassDropdown)}
              className="flex items-center justify-between w-full px-3 py-2.5 bg-[var(--surface)] rounded-lg"
            >
              <span className="text-sm">{selectedClass}</span>
              <ChevronDown size={14} className="text-[var(--text-light)]" />
            </button>
            {showClassDropdown && (
              <div className="absolute top-full left-0 w-full mt-1 bg-white rounded-xl shadow-lg z-50 overflow-hidden">
                {classOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setSelectedClass(opt); setShowClassDropdown(false); }}
                    className={cn(
                      "w-full px-4 py-3 text-left text-sm transition-colors",
                      opt === selectedClass ? "text-[var(--primary)] font-semibold bg-[var(--primary-light)]" : "hover:bg-[var(--surface)]"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Passengers */}
          <label className="text-[10px] text-[var(--text-light)] font-semibold uppercase mb-1 block">Passengers</label>
          <div className="bg-[var(--surface)] rounded-lg px-3 divide-y divide-[var(--surface-dark)]">
            <Counter label="Adults" value={adults} onChange={setAdults} min={1} />
            <Counter label="Children" value={children} onChange={setChildren} />
            <Counter label="Infants" value={infants} onChange={setInfants} />
          </div>

          <Button size="full" className="mt-4" onClick={() => setShowFilters(false)}>Apply Filters</Button>
        </Card>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          {results.length} <span className="text-[var(--text-light)] font-normal">places found</span>
        </p>
      </div>

      {/* Results */}
      <div className="space-y-3">
        {results.map((hotel) => (
          <Link key={hotel.id} href={`/hotel/${hotel.id}`}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform mb-3">
              <div className="relative h-44">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${hotel.images[0]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <button
                  onClick={(e) => { e.preventDefault(); toggleFav(hotel.id); }}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <Heart size={14} className={favorites.includes(hotel.id) ? "fill-red-500 text-red-500" : "text-[var(--text-light)]"} />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="text-[10px] bg-white/90 text-[var(--primary)] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {hotel.category}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">{hotel.name}</h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={11} className="text-[var(--text-light)]" />
                      <span className="text-[11px] text-[var(--text-light)]">{hotel.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}</p>
                    <p className="text-[10px] text-[var(--text-light)]">/night</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <Star size={11} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold">{hotel.rating}</span>
                    <span className="text-[10px] text-[var(--text-light)]">({hotel.reviewCount} reviews)</span>
                  </div>
                  <div className="flex gap-2 text-[10px] text-[var(--text-light)]">
                    <span>🕐 {hotel.duration}</span>
                    <span>🌡 {hotel.temperature}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
