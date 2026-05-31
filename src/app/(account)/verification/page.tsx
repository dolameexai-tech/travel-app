"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, CreditCard, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const verificationOptions = [
  { id: "passport", icon: FileText, label: "Your Passport", description: "Upload your passport photo" },
  { id: "license", icon: CreditCard, label: "Driving Licence", description: "Upload your driving licence" },
];

export default function VerificationPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="ID Verification" showBack />

      <p className="text-sm text-[var(--text-secondary)] mb-6">
        Please select a document type for identity verification.
      </p>

      <div className="space-y-3 mb-8">
        {verificationOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setSelected(opt.id)}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border-2 transition-all text-left",
              selected === opt.id
                ? "border-[var(--primary)] bg-[var(--primary-light)]"
                : "border-[var(--surface-dark)] bg-white"
            )}
          >
            <div className={cn(
              "w-14 h-14 rounded-[var(--radius-md)] flex items-center justify-center",
              selected === opt.id ? "bg-[var(--primary)]" : "bg-[var(--surface)]"
            )}>
              <opt.icon size={24} className={selected === opt.id ? "text-white" : "text-[var(--text-secondary)]"} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sm">{opt.label}</h3>
              <p className="text-xs text-[var(--text-light)]">{opt.description}</p>
            </div>
            {selected === opt.id && (
              <Check size={20} className="text-[var(--primary)]" />
            )}
          </button>
        ))}
      </div>

      <Button size="full" disabled={!selected}>
        Verify
      </Button>
    </div>
  );
}
