"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth-store";
import { getUserBookings } from "@/lib/db";
import type { Booking } from "@/types/booking";
import { formatCurrency } from "@/lib/utils";
import { Calendar, MapPin, CheckCircle, XCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const statusConfig = {
  confirmed: { label: "Confirmed", icon: CheckCircle, color: "text-green-600 bg-green-50" },
  pending: { label: "Pending", icon: Clock, color: "text-yellow-600 bg-yellow-50" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-500 bg-red-50" },
  completed: { label: "Completed", icon: CheckCircle, color: "text-[var(--primary)] bg-[var(--primary-light)]" },
};

// Demo bookings for display
const demoBookings = [
  { id: "1", hotelId: "5", hotelName: "The River Front Resort", checkIn: "12 June 2025", checkOut: "13 June 2025", totalPrice: 175, status: "confirmed", guests: 2 },
  { id: "2", hotelId: "6", hotelName: "Grand Palace Hotel", checkIn: "20 July 2025", checkOut: "24 July 2025", totalPrice: 920, status: "pending", guests: 2 },
  { id: "3", hotelId: "7", hotelName: "Marina Bay Sands", checkIn: "5 March 2025", checkOut: "8 March 2025", totalPrice: 1350, status: "completed", guests: 2 },
];

export default function BookingHistoryPage() {
  const { user } = useAuthStore();

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="My Trips" showBack={false} />

      <div className="space-y-3">
        {demoBookings.map((booking) => {
          const status = statusConfig[booking.status as keyof typeof statusConfig];
          return (
            <Card key={booking.id} variant="elevated" padding="none" className="overflow-hidden active:scale-[0.98] transition-transform">
              <div
                className="h-28 bg-cover bg-center"
                style={{ backgroundImage: `url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400)` }}
              />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-sm">{booking.hotelName}</h3>
                  <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1", status.color)}>
                    <status.icon size={10} />
                    {status.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-1">
                  <Calendar size={12} className="text-[var(--primary)]" />
                  <span>{booking.checkIn} → {booking.checkOut}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-[var(--text-light)]">{booking.guests} guests · Ref #{booking.id.padStart(5, "0")}</span>
                  <span className="text-sm font-bold text-[var(--primary)]">{formatCurrency(booking.totalPrice)}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
