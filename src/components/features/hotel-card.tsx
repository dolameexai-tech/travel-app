"use client";

import Link from "next/link";
import { Star, MapPin, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";

interface HotelCardProps {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  isFavorite?: boolean;
  variant?: "horizontal" | "vertical";
}

export function HotelCard({
  id,
  name,
  location,
  price,
  rating,
  image,
  isFavorite,
  variant = "vertical",
}: HotelCardProps) {
  if (variant === "horizontal") {
    return (
      <Link href={`/hotel/${id}`}>
        <Card variant="elevated" padding="none" className="flex overflow-hidden">
          <div className="w-28 h-28 relative flex-shrink-0">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            />
          </div>
          <div className="flex-1 p-3 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)] line-clamp-1">{name}</h3>
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-[var(--text-light)]" />
                <span className="text-xs text-[var(--text-light)]">{location}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-semibold">{rating}</span>
              </div>
              <span className="text-sm font-bold text-[var(--primary)]">{formatCurrency(price)}</span>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/hotel/${id}`}>
      <Card variant="elevated" padding="none" className="overflow-hidden w-[200px] flex-shrink-0">
        <div className="relative h-36">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          <button className={cn(
            "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center",
            "bg-white/80 backdrop-blur-sm"
          )}>
            <Heart
              size={16}
              className={cn(isFavorite ? "fill-red-500 text-red-500" : "text-[var(--text-light)]")}
            />
          </button>
          <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full">
            <div className="flex items-center gap-1">
              <Star size={10} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-semibold">{rating}</span>
            </div>
          </div>
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-sm text-[var(--text-primary)] line-clamp-1">{name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin size={12} className="text-[var(--text-light)]" />
            <span className="text-xs text-[var(--text-light)]">{location}</span>
          </div>
          <p className="text-sm font-bold text-[var(--primary)] mt-2">{formatCurrency(price)}</p>
        </div>
      </Card>
    </Link>
  );
}
