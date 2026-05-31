"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Bell, Plane, Building, Bus, CalendarDays, ArrowRight } from "lucide-react";
import { HotelCard } from "@/components/features/hotel-card";
import { useAuth } from "@/hooks/useAuth";
import { hotels } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const categories = [
  { icon: Plane, label: "Trips", color: "#E8F5EE", href: "/search?type=trips" },
  { icon: Building, label: "Hotels", color: "#E3F0FF", href: "/search?type=hotels" },
  { icon: Bus, label: "Transport", color: "#FFF3E3", href: "/search?type=transport" },
  { icon: CalendarDays, label: "Events", color: "#FFE3E8", href: "/search?type=events" },
];

const collections = [
  { label: "Slow island mornings", count: 12, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400", color: "#4DB6AC" },
  { label: "City escapes", count: 18, image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400", color: "#5C6BC0" },
  { label: "Above the clouds", count: 9, image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400", color: "#8D6E63" },
  { label: "Architectural stays", count: 14, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", color: "#78909C" },
];

const popularDestinations = hotels.slice(0, 4);
const nearbyHotels = hotels.slice(4, 7);

export default function HomePage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState("Trips");

  return (
    <div className="pt-6 page-transition pb-2">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs text-[var(--text-light)] font-medium">Welcome back 👋</p>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] leading-tight mt-0.5">
            Where Do You<br />
            <span className="text-[var(--primary)]">Want Go?</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
            {user?.fullName?.charAt(0).toUpperCase() || "M"}
          </div>
          <button className="w-10 h-10 bg-[var(--surface)] rounded-full flex items-center justify-center relative">
            <Bell size={18} className="text-[var(--text-secondary)]" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[var(--primary)] rounded-full border-2 border-white" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <Link href="/search">
        <div className="flex items-center gap-3 px-4 py-3.5 bg-[var(--surface)] rounded-2xl mb-6 active:scale-[0.98] transition-transform shadow-sm">
          <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center flex-shrink-0">
            <Search size={15} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Search destinations, hotels...</p>
            <p className="text-[10px] text-[var(--text-light)]">Anywhere · Anytime · Any guests</p>
          </div>
        </div>
      </Link>

      {/* Popular Categories */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-[var(--text-primary)] mb-3">Popular Categories</h2>
        <div className="flex gap-3">
          {categories.map((cat) => (
            <Link key={cat.label} href={cat.href} className="flex flex-col items-center gap-2 flex-1">
              <div
                onClick={() => setActiveCategory(cat.label)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
                  activeCategory === cat.label ? "shadow-lg ring-2 ring-[var(--primary)]/40 scale-105" : ""
                }`}
                style={{ backgroundColor: cat.color }}
              >
                <cat.icon size={22} className="text-[var(--text-primary)]" />
              </div>
              <span className={`text-[10px] font-medium ${
                activeCategory === cat.label ? "text-[var(--primary)] font-bold" : "text-[var(--text-secondary)]"
              }`}>{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Editor's Picks — Popular Destinations */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-wider">Editor's Picks</p>
            <h2 className="text-base font-bold text-[var(--text-primary)]">Worth the journey</h2>
          </div>
          <Link href="/explore" className="flex items-center gap-1 text-xs text-[var(--primary)] font-semibold">
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6" style={{ scrollbarWidth: "none" }}>
          {popularDestinations.map((dest) => (
            <HotelCard key={dest.id} id={dest.id} name={dest.name} location={dest.location} price={dest.price} rating={dest.rating} image={dest.images[0]} variant="vertical" />
          ))}
        </div>
      </div>

      {/* Collections — Moods & Places */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-wider">Collections</p>
            <h2 className="text-base font-bold text-[var(--text-primary)]">Moods & places</h2>
          </div>
          <Link href="/explore" className="flex items-center gap-1 text-xs text-[var(--primary)] font-semibold">
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {collections.map((col) => (
            <Link key={col.label} href="/explore">
              <div className="relative h-28 rounded-2xl overflow-hidden active:scale-95 transition-transform">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${col.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white text-xs font-semibold leading-tight">{col.label}</p>
                  <p className="text-white/70 text-[10px] mt-0.5">{col.count} stays</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stays we love — Nearby Hotels */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-wider">Hand-Picked</p>
            <h2 className="text-base font-bold text-[var(--text-primary)]">Stays we love</h2>
          </div>
          <Link href="/explore" className="flex items-center gap-1 text-xs text-[var(--primary)] font-semibold">
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="space-y-3">
          {nearbyHotels.map((hotel) => (
            <Link key={hotel.id} href={`/hotel/${hotel.id}`}>
              <div className="flex gap-3 bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform mb-3">
                <div
                  className="w-24 h-24 bg-cover bg-center flex-shrink-0"
                  style={{ backgroundImage: `url(${hotel.images[0]})` }}
                />
                <div className="flex-1 py-3 pr-3">
                  <p className="text-[9px] font-bold text-[var(--primary)] uppercase tracking-wider">{hotel.category.toUpperCase()}</p>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mt-0.5 line-clamp-1">{hotel.name}</h3>
                  <p className="text-[11px] text-[var(--text-light)]">{hotel.location}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-xs">★</span>
                      <span className="text-xs font-semibold">{hotel.rating}</span>
                      <span className="text-[10px] text-[var(--text-light)]">· {hotel.reviewCount}</span>
                    </div>
                    <span className="text-sm font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}<span className="text-[10px] font-normal text-[var(--text-light)]">/night</span></span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
