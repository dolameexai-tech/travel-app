"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface CounterProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function Counter({ label, value, onChange, min = 0, max = 10 }: CounterProps) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-base text-[var(--text-primary)] font-medium">{label}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-all",
            "border border-[var(--surface-dark)]",
            value <= min ? "opacity-40 cursor-not-allowed" : "hover:border-[var(--primary)] hover:text-[var(--primary)]"
          )}
        >
          <Minus size={16} />
        </button>
        <span className="w-6 text-center text-lg font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-all",
            "border border-[var(--surface-dark)]",
            value >= max ? "opacity-40 cursor-not-allowed" : "hover:border-[var(--primary)] hover:text-[var(--primary)]"
          )}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
