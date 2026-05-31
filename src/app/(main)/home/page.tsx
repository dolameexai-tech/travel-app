"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Bell, Plane, Building, Bus, CalendarDays } from "lucide-react";
import { HotelCard } from "@/components/features/hotel-card";
import { useAuth } from "@/hooks/useAuth";

const categories = [
  { icon: Plane, label: "Trips", color: "#E8F5EE" },
  { icon: Building, label: "Hotels", color: "#E3F0FF" },
  { icon: Bus, label: "Transport", color: "#FFF3E3" },
  { icon: CalendarDays, label: "Events", color: "#FFE3E8" },
];

const popularDestinations = [
  { id: "1", name: "Bermuda Triangle", location: "Atlantic Ocean", price: 1200, rating: 4.8, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400" },
  { id: "2", name: "Bali Paradise", location: "Indonesia", price: 850, rating: 4.9, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
  { id: "3", name: "Swiss Alps", location: "Switzerland", price: 2100, rating: 4.7, image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400" },
  { id: "4", name: "Santorini", location: "Greece", price: 1800, rating: 4.9, image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400" },
];

const nearbyHotels = [
  { id: "5", name: "The River Front Resort", location: "New York, US", price: 145, rating: 4.5, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400" },
  { id: "6", name: "Grand Palace Hotel", location: "Bangkok, TH", price: 230, rating: 4.6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400" },
  { id: "7", name: "Marina Bay Sands", location: "Singapore", price: 450, rating: 4.8, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400" },
];

export default function HomePage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState("Trips");

  return (
    <div className="pt-6 page-transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-[var(--text-light)]">Welcome back</p>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] leading-tight">
            Where Do You<br />Want Go
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.fullName?.charAt(0) || "M"}
          </div>
          <button className="w-10 h-10 bg-[var(--surface)] rounded-full flex items-center justify-center relative">
            <Bell size={20} className="text-[var(--text-secondary)]" />
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[var(--primary)] rounded-full border-2 border-white" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <Link href="/search">
        <div className="flex items-center gap-3 px-4 py-3.5 bg-[var(--surface)] rounded-[var(--radius-xl)] mb-6 hover:shadow-sm transition-shadow">
          <Search size={18} className="text-[var(--text-light)]" />
          <span className="text-sm text-[var(--text-light)]">Search destinations, hotels...</span>
        </div>
      </Link>

      {/* Popular Categories */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-[var(--text-primary)] mb-3">Popular Categories</h2>
        <div className="flex gap-3">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className="flex flex-col items-center gap-2 flex-1"
            >
              <div
                className={`w-14 h-14 rounded-[var(--radius-lg)] flex items-center justify-center transition-all active:scale-90 ${
                  activeCategory === cat.label ? "shadow-md ring-2 ring-[var(--primary)]/30" : ""
                }`}
                style={{ backgroundColor: cat.color }}
              >
                <cat.icon size={24} className="text-[var(--text-primary)]" />
              </div>
              <span className={`text-[10px] font-medium ${
                activeCategory === cat.label ? "text-[var(--primary)] font-bold" : "text-[var(--text-secondary)]"
              }`}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Destinations */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Popular Destinations</h2>
          <Link href="/explore" className="text-xs text-[var(--primary)] font-semibold">See All</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6" style={{ scrollbarWidth: "none" }}>
          {popularDestinations.map((dest) => (
            <HotelCard key={dest.id} {...dest} variant="vertical" />
          ))}
        </div>
      </div>

      {/* Nearby Hotels */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Nearby Hotels</h2>
          <Link href="/explore" className="text-xs text-[var(--primary)] font-semibold">See All</Link>
        </div>
        <div className="space-y-3">
          {nearbyHotels.map((hotel) => (
            <HotelCard key={hotel.id} {...hotel} variant="horizontal" />
          ))}
        </div>
      </div>
    </div>
  );
}
