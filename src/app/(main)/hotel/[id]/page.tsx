"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, Star, Clock, Route, Thermometer, Wifi, Car, Dumbbell, Coffee, Utensils, Wind, Share2 } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { getHotelById, hotels } from "@/lib/mock-data";

const detailTabs = ["Overview", "Details", "Reviews", "Guide"];
const facilities = [
  { icon: Wifi, label: "Wifi" },
  { icon: Car, label: "Parking" },
  { icon: Dumbbell, label: "Gym" },
  { icon: Coffee, label: "Cafe" },
  { icon: Utensils, label: "Restaurant" },
  { icon: Wind, label: "AC" },
];

const reviews = [
  { name: "Sarah J.", rating: 5, text: "Amazing place! The view was breathtaking.", date: "2 weeks ago" },
  { name: "Mike T.", rating: 4, text: "Great service and beautiful location. Will come back!", date: "1 month ago" },
  { name: "Lisa W.", rating: 5, text: "Perfect for a relaxing vacation. Highly recommend!", date: "1 month ago" },
];

export default function HotelDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [activeTab, setActiveTab] = useState("Overview");
  const [isFavorite, setIsFavorite] = useState(false);

  const hotel = getHotelById(params.id as string) || hotels[0];

  return (
    <MobileLayout noPadding>
      {/* Hero Image */}
      <div className="relative h-[42vh]">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${hotel.images[0]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/10" />

        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm active:scale-90"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm active:scale-90">
              <Share2 size={18} />
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm active:scale-90"
            >
              <Heart size={18} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={cn("h-1.5 rounded-full transition-all", i === 0 ? "w-6 bg-white" : "w-1.5 bg-white/50")} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 relative z-10 page-transition">
        <div className="bg-white rounded-t-[24px] pt-6 pb-4">
          <div className="flex items-start justify-between mb-1">
            <div className="flex-1">
              <h1 className="text-xl font-bold text-[var(--text-primary)] leading-tight">{hotel.name}</h1>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-semibold">{hotel.rating}</span>
                <span className="text-xs text-[var(--text-light)]">({hotel.reviewCount} Reviews)</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}</span>
              <p className="text-[10px] text-[var(--text-light)]">/ per tour</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-5 mb-4 bg-[var(--surface)] rounded-full p-1">
            {detailTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 py-2.5 text-xs font-medium rounded-full transition-all",
                  activeTab === tab
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "Overview" && (
            <div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{hotel.description}</p>
              <div className="flex gap-4 mb-6">
                {[
                  { icon: Clock, value: hotel.duration || "5 Days" },
                  { icon: Route, value: hotel.distance || "620 KM" },
                  { icon: Thermometer, value: hotel.temperature || "30°C" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-3 py-2 bg-[var(--surface)] rounded-full">
                    <stat.icon size={14} className="text-[var(--primary)]" />
                    <span className="text-xs text-[var(--text-secondary)] font-medium">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Reviews" && (
            <div className="space-y-4">
              {reviews.map((review, i) => (
                <div key={i} className="bg-[var(--surface)] rounded-[var(--radius-md)] p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold">{review.name}</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={10} className={j < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{review.text}</p>
                  <p className="text-[10px] text-[var(--text-light)] mt-1">{review.date}</p>
                </div>
              ))}
            </div>
          )}

          {(activeTab === "Details" || activeTab === "Guide") && (
            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                Located in {hotel.location}, this {hotel.category} offers world-class amenities and unforgettable experiences. {hotel.description}
              </p>
            </div>
          )}

          {/* Facilities */}
          <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3 mt-5">Our Facilities</h3>
          <div className="flex gap-4 mb-8 overflow-x-auto pb-1">
            {facilities.map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-1.5 min-w-[48px]">
                <div className="w-11 h-11 bg-[var(--surface)] rounded-[var(--radius-md)] flex items-center justify-center">
                  <f.icon size={18} className="text-[var(--text-secondary)]" />
                </div>
                <span className="text-[10px] text-[var(--text-light)]">{f.label}</span>
              </div>
            ))}
          </div>

          {/* Book button */}
          <div className="flex items-center gap-4 pb-4">
            <div>
              <span className="text-xl font-bold text-[var(--primary)]">{formatCurrency(hotel.price)}</span>
              <span className="text-[10px] text-[var(--text-light)]"> /per tour</span>
            </div>
            <Button size="full" className="flex-1" onClick={() => router.push("/booking")}>
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
