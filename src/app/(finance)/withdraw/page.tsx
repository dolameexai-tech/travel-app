"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
  { id: "1", name: "Visa ending 4242", type: "visa" },
  { id: "2", name: "Mastercard ending 8888", type: "mastercard" },
];

export default function WithdrawPage() {
  const [amount, setAmount] = useState("1000");
  const [selectedCard, setSelectedCard] = useState(cards[0].id);

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Withdraw" showBack />

      <div className="text-center mb-8">
        <p className="text-sm text-[var(--text-light)]">Transfer Amount</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-4xl font-bold">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-4xl font-bold bg-transparent w-32 text-center focus:outline-none"
          />
        </div>
      </div>

      <h3 className="font-bold text-sm mb-3">Choose Card</h3>
      <div className="space-y-2 mb-8">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => setSelectedCard(card.id)}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-[var(--radius-md)] transition-all",
              selectedCard === card.id ? "bg-[var(--primary-light)] border-2 border-[var(--primary)]" : "bg-[var(--surface)]"
            )}
          >
            <CreditCard size={20} className={selectedCard === card.id ? "text-[var(--primary)]" : "text-[var(--text-light)]"} />
            <span className="text-sm font-medium">{card.name}</span>
          </button>
        ))}
      </div>

      <Button size="full">Withdraw</Button>
    </div>
  );
}
