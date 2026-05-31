"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

export default function AddCardPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    cardNumber: "",
    holderName: "",
    expiry: "",
    cvv: "",
  });

  const isValid = form.cardNumber && form.holderName && form.expiry && form.cvv;

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Add New Card" showBack />

      {/* Card preview */}
      <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-[var(--radius-xl)] p-6 mb-8 text-white">
        <div className="flex items-center justify-between mb-8">
          <div className="w-10 h-7 bg-yellow-300/80 rounded" />
          <CreditCard size={28} />
        </div>
        <p className="text-lg tracking-[3px] font-mono mb-4">
          {form.cardNumber || "•••• •••• •••• ••••"}
        </p>
        <div className="flex justify-between text-sm">
          <div>
            <p className="text-white/60 text-xs">Card Holder</p>
            <p className="font-medium">{form.holderName || "Your Name"}</p>
          </div>
          <div>
            <p className="text-white/60 text-xs">Expires</p>
            <p className="font-medium">{form.expiry || "MM/YY"}</p>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-sm mb-4">Enter Information</h3>
      <div className="space-y-4">
        <Input
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          value={form.cardNumber}
          onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
        />
        <Input
          label="Card Holder Name"
          placeholder="John Parker"
          value={form.holderName}
          onChange={(e) => setForm({ ...form, holderName: e.target.value })}
        />
        <div className="flex gap-3">
          <Input
            label="Expiration Date"
            placeholder="MM/YY"
            value={form.expiry}
            onChange={(e) => setForm({ ...form, expiry: e.target.value })}
          />
          <Input
            label="CVV"
            placeholder="123"
            value={form.cvv}
            onChange={(e) => setForm({ ...form, cvv: e.target.value })}
          />
        </div>
      </div>

      <Button size="full" className="mt-8" disabled={!isValid}>
        Save Card
      </Button>
    </div>
  );
}
