"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { CreditCard, Calendar, Users, MessageSquare, CheckCircle } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { createBooking } from "@/lib/db";

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", icon: "💳" },
  { id: "paypal", label: "PayPal", icon: "🅿️" },
  { id: "apple", label: "Apple Pay", icon: "🍎" },
];

const bookingDetails = {
  hotelId: "5",
  hotelName: "The River Front Resort",
  image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
  nightlyRate: 145,
  nights: 1,
  checkIn: "12 June 2025",
  checkOut: "13 June 2025",
  rooms: 1,
  guests: 2,
  serviceFee: 12,
  taxes: 18,
};

export default function BookingPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [specialRequest, setSpecialRequest] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("card");

  const subtotal = bookingDetails.nightlyRate * bookingDetails.nights;
  const total = subtotal + bookingDetails.serviceFee + bookingDetails.taxes;

  const handlePayNow = async () => {
    setIsLoading(true);
    try {
      // Save to Firestore if user is logged in
      if (user && user.id !== "demo") {
        await createBooking({
          hotelId: bookingDetails.hotelId,
          userId: user.id,
          checkIn: new Date("2025-06-12"),
          checkOut: new Date("2025-06-13"),
          rooms: bookingDetails.rooms,
          guests: bookingDetails.guests,
          totalPrice: total,
          status: "pending",
          specialRequest,
          paymentMethod: selectedPayment,
        });
      }
      // Simulate payment processing
      await new Promise((r) => setTimeout(r, 1500));
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => router.push("/home"), 3000);
    } catch {
      // Demo mode
      await new Promise((r) => setTimeout(r, 1500));
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => router.push("/home"), 3000);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-6 page-transition">
        <div className="w-24 h-24 bg-[var(--primary-light)] rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
          <CheckCircle size={52} className="text-[var(--primary)]" />
        </div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Booking Confirmed! 🎉</h2>
        <p className="text-sm text-[var(--text-secondary)] max-w-[260px]">
          Your stay at <span className="font-semibold">{bookingDetails.hotelName}</span> is confirmed. Have an amazing trip!
        </p>
        <div className="mt-6 bg-[var(--primary-light)] rounded-2xl px-6 py-4 text-sm text-[var(--primary)] font-semibold">
          Booking Reference: #TRV{Math.floor(Math.random() * 90000) + 10000}
        </div>
        <p className="text-xs text-[var(--text-light)] mt-4">Redirecting to Home...</p>
      </div>
    );
  }

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Confirm Booking" showBack />

      {/* Hotel summary */}
      <Card variant="elevated" padding="none" className="mb-4 overflow-hidden">
        <div className="flex gap-3 p-4">
          <div
            className="w-20 h-20 rounded-xl bg-cover bg-center flex-shrink-0"
            style={{ backgroundImage: `url(${bookingDetails.image})` }}
          />
          <div className="flex-1">
            <h3 className="font-bold text-sm">{bookingDetails.hotelName}</h3>
            <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-secondary)]">
              <Calendar size={12} className="text-[var(--primary)]" />
              <span>{bookingDetails.checkIn} → {bookingDetails.checkOut}</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-secondary)]">
              <Users size={12} className="text-[var(--primary)]" />
              <span>{bookingDetails.rooms} room · {bookingDetails.guests} guests</span>
            </div>
          </div>
        </div>
        {/* Price breakdown */}
        <div className="border-t border-[var(--surface)] px-4 py-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">{formatCurrency(bookingDetails.nightlyRate)} × {bookingDetails.nights} night</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Service fee</span>
            <span>{formatCurrency(bookingDetails.serviceFee)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-secondary)]">Taxes</span>
            <span>{formatCurrency(bookingDetails.taxes)}</span>
          </div>
          <div className="flex justify-between font-bold pt-2 border-t border-[var(--surface)]">
            <span>Total</span>
            <span className="text-[var(--primary)] text-base">{formatCurrency(total)}</span>
          </div>
        </div>
      </Card>

      {/* Special Request */}
      <Card variant="elevated" className="mb-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <MessageSquare size={15} className="text-[var(--primary)]" />
          Special Request
        </h3>
        <textarea
          placeholder="Any special requests for the hotel..."
          value={specialRequest}
          onChange={(e) => setSpecialRequest(e.target.value)}
          className="w-full px-3 py-2.5 bg-[var(--surface)] rounded-xl text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        />
      </Card>

      {/* Payment Method */}
      <Card variant="elevated" className="mb-6">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <CreditCard size={15} className="text-[var(--primary)]" />
          Payment Method
        </h3>
        <div className="space-y-2">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedPayment(method.id)}
              className={cn(
                "flex items-center gap-3 w-full p-3 rounded-xl transition-all text-left active:scale-[0.98]",
                selectedPayment === method.id
                  ? "bg-[var(--primary-light)] border-2 border-[var(--primary)]"
                  : "bg-[var(--surface)]"
              )}
            >
              <span className="text-xl">{method.icon}</span>
              <span className="text-sm font-medium flex-1">{method.label}</span>
              {selectedPayment === method.id && (
                <CheckCircle size={16} className="text-[var(--primary)]" />
              )}
            </button>
          ))}
        </div>
      </Card>

      <Button size="full" isLoading={isLoading} onClick={handlePayNow}>
        Pay {formatCurrency(total)}
      </Button>
      <p className="text-center text-[10px] text-[var(--text-light)] mt-3">🔒 Secured & encrypted payment</p>
    </div>
  );
}
