"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { CreditCard, Calendar, Users, MessageSquare } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function BookingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [specialRequest, setSpecialRequest] = useState("");

  const bookingDetails = {
    hotelName: "Emerald Bay Inn",
    nightlyRate: 145,
    nights: 1,
    checkIn: "12 June 2025",
    checkOut: "13 June 2025",
    rooms: 1,
    guests: 2,
    total: 145,
  };

  const handlePayNow = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push("/success");
    }, 2000);
  };

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Payment" showBack />

      {/* Hotel Info */}
      <Card variant="elevated" className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center">
            <CreditCard size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm">{bookingDetails.hotelName}</h3>
            <p className="text-xs text-[var(--text-light)]">{formatCurrency(bookingDetails.nightlyRate)} / night/day</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Check In</span>
            <span className="font-medium">{bookingDetails.checkIn}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Check Out</span>
            <span className="font-medium">{bookingDetails.checkOut}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">For</span>
            <span className="font-medium">{bookingDetails.rooms} Room, {bookingDetails.guests} Guests</span>
          </div>
          <div className="h-[1px] bg-[var(--surface)]" />
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Total</span>
            <span className="font-bold text-lg">{formatCurrency(bookingDetails.total)}</span>
          </div>
        </div>
      </Card>

      {/* Special Request */}
      <Card variant="elevated" className="mb-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <MessageSquare size={16} className="text-[var(--primary)]" />
          Special Request
        </h3>
        <textarea
          placeholder="Any special request..."
          value={specialRequest}
          onChange={(e) => setSpecialRequest(e.target.value)}
          className="w-full px-3 py-2.5 bg-[var(--surface)] rounded-[var(--radius-md)] text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        />
      </Card>

      {/* Payment Method */}
      <Card variant="elevated" className="mb-6">
        <h3 className="font-bold text-sm mb-3">Payment Method</h3>
        <div className="space-y-2">
          {["Credit Card", "PayPal", "Apple Pay"].map((method, i) => (
            <label key={method} className="flex items-center gap-3 p-3 bg-[var(--surface)] rounded-[var(--radius-md)] cursor-pointer">
              <input
                type="radio"
                name="payment"
                defaultChecked={i === 0}
                className="w-4 h-4 accent-[var(--primary)]"
              />
              <span className="text-sm font-medium">{method}</span>
            </label>
          ))}
        </div>
      </Card>

      {/* Pay Button */}
      <Button size="full" isLoading={isLoading} onClick={handlePayNow}>
        Pay Now
      </Button>
    </div>
  );
}
