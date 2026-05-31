"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, User } from "lucide-react";
import { cn } from "@/lib/utils";

const contacts = [
  { id: "1", name: "Anahi Ramirez", avatar: "AR" },
  { id: "2", name: "Rupert Mager", avatar: "RM" },
  { id: "3", name: "Neito Amiby", avatar: "NA" },
  { id: "4", name: "Elma Wallentz", avatar: "EW" },
];

export default function TransferPage() {
  const router = useRouter();
  const [amount, setAmount] = useState("1000");
  const [selectedContact, setSelectedContact] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  if (step === 2) {
    return (
      <div className="pt-2 pb-8 page-transition">
        <Header title="Transfer" showBack />

        <div className="text-center mb-8">
          <p className="text-sm text-[var(--text-light)]">Transfer Amount</p>
          <h1 className="text-4xl font-bold text-[var(--text-primary)] mt-1">${amount}</h1>
        </div>

        <h3 className="font-bold text-sm mb-3">Select Receiver</h3>
        <div className="space-y-2 mb-8">
          {contacts.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedContact(c.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-[var(--radius-md)] transition-all",
                selectedContact === c.id ? "bg-[var(--primary-light)] border-2 border-[var(--primary)]" : "bg-[var(--surface)]"
              )}
            >
              <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                {c.avatar}
              </div>
              <span className="text-sm font-medium flex-1 text-left">{c.name}</span>
            </button>
          ))}
        </div>

        <Button size="full" disabled={!selectedContact}>
          Transfer
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Transfer" showBack />

      <div className="text-center mb-8">
        <p className="text-sm text-[var(--text-light)]">Transfer Amount</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-4xl font-bold text-[var(--text-primary)]">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-4xl font-bold text-[var(--text-primary)] bg-transparent w-32 text-center focus:outline-none"
          />
        </div>
      </div>

      {/* Quick amounts */}
      <div className="flex gap-2 justify-center mb-8">
        {["100", "500", "1000", "5000"].map((val) => (
          <button
            key={val}
            onClick={() => setAmount(val)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-medium transition-all",
              amount === val ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--text-secondary)]"
            )}
          >
            ${val}
          </button>
        ))}
      </div>

      <h3 className="font-bold text-sm mb-3">Send To</h3>
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        <button className="flex flex-col items-center gap-2 min-w-[60px]">
          <div className="w-12 h-12 border-2 border-dashed border-[var(--surface-dark)] rounded-full flex items-center justify-center">
            <Plus size={20} className="text-[var(--text-light)]" />
          </div>
          <span className="text-[10px] text-[var(--text-light)]">Add</span>
        </button>
        {contacts.slice(0, 3).map((c) => (
          <button key={c.id} className="flex flex-col items-center gap-2 min-w-[60px]" onClick={() => { setSelectedContact(c.id); setStep(2); }}>
            <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white text-xs font-bold">
              {c.avatar}
            </div>
            <span className="text-[10px] text-[var(--text-secondary)]">{c.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      <Button size="full" onClick={() => setStep(2)}>
        Continue
      </Button>
    </div>
  );
}
