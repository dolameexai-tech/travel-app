"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { HotelCard } from "@/components/features/hotel-card";
import { MapPin, Calendar, ChevronDown, SlidersHorizontal, Map, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const classOptions = ["Economy", "Premium Economy", "Business", "First"];

const tabs = [
  { label: "Filters", icon: SlidersHorizontal },
  { label: "Notes", icon: FileText },
  { label: "Maps", icon: Map },
];

const searchResults = [
  { id: "1", name: "Island The Journey", location: "Maldives", price: 1200, rating: 4.8, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400" },
  { id: "2", name: "The River Front Resort", location: "Bali, Indonesia", price: 145, rating: 4.5, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400" },
  { id: "3", name: "Paris, France", location: "Europe", price: 1000, rating: 4.9, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400" },
];

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState("Filters");
  const [city, setCity] = useState("New York, United States");
  const [checkIn, setCheckIn] = useState("Sat, 12 Jun");
  const [checkOut, setCheckOut] = useState("Sun, 13 Jun");
  const [selectedClass, setSelectedClass] = useState("Economy");
  const [showClassDropdown, setShowClassDropdown] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  return (
    <div className="pt-2 page-transition">
      <Header title="Search Hotels" showBack />

      {/* Location */}
      <div className="mb-4">
        <label className="text-xs text-[var(--text-light)] mb-1 block">City / Hotels</label>
        <div className="flex items-center gap-2 px-3 py-3 bg-[var(--surface)] rounded-[var(--radius-md)]">
          <MapPin size={16} className="text-[var(--primary)]" />
          <span className="text-sm text-[var(--text-primary)] font-medium">{city}</span>
        </div>
      </div>

      {/* Dates */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1">
          <label className="text-xs text-[var(--text-light)] mb-1 block">Check In</label>
          <div className="flex items-center gap-2 px-3 py-3 bg-[var(--surface)] rounded-[var(--radius-md)]">
            <Calendar size={14} className="text-[var(--text-light)]" />
            <span className="text-sm">{checkIn}</span>
          </div>
        </div>
        <div className="flex-1">
          <label className="text-xs text-[var(--text-light)] mb-1 block">Check Out</label>
          <div className="flex items-center gap-2 px-3 py-3 bg-[var(--surface)] rounded-[var(--radius-md)]">
            <Calendar size={14} className="text-[var(--text-light)]" />
            <span className="text-sm">{checkOut}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(tab.label)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all",
              activeTab === tab.label
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface)] text-[var(--text-secondary)]"
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Class selector */}
      <div className="relative mb-3">
        <button
          onClick={() => setShowClassDropdown(!showClassDropdown)}
          className="flex items-center justify-between w-full px-3 py-3 bg-[var(--surface)] rounded-[var(--radius-md)]"
        >
          <span className="text-sm">{selectedClass}</span>
          <ChevronDown size={16} className="text-[var(--text-light)]" />
        </button>
        {showClassDropdown && (
          <div className="absolute top-full left-0 w-full mt-1 bg-white rounded-[var(--radius-md)] shadow-[var(--card-shadow-lg)] z-50">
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
      <div className="bg-[var(--surface)] rounded-[var(--radius-md)] px-4 mb-4">
        <Counter label="Adults" value={adults} onChange={setAdults} min={1} />
        <Counter label="Children" value={children} onChange={setChildren} />
        <Counter label="Infants" value={infants} onChange={setInfants} />
      </div>

      <Button size="full" className="mb-6">Search</Button>

      {/* Results */}
      <div className="space-y-3">
        {searchResults.map((hotel) => (
          <HotelCard key={hotel.id} {...hotel} variant="horizontal" />
        ))}
      </div>
    </div>
  );
}
