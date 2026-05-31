"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const countries = [
  { code: "+1", flag: "🇺🇸", name: "US" },
  { code: "+66", flag: "🇹🇭", name: "TH" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+81", flag: "🇯🇵", name: "JP" },
  { code: "+86", flag: "🇨🇳", name: "CN" },
  { code: "+91", flag: "🇮🇳", name: "IN" },
];

export function PhoneInput({ value, onChange, error }: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="w-full space-y-1.5">
      <label className="text-sm font-bold text-[var(--text-primary)]">
        Enter Your Phone Number
      </label>
      <div className="relative flex">
        <button
          type="button"
          onClick={() => setShowDropdown(!showDropdown)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-3.5 bg-[var(--surface)] border border-transparent rounded-l-[var(--radius-md)]",
            "hover:bg-[var(--surface-dark)] transition-colors",
            error && "border-[var(--error)]"
          )}
        >
          <span className="text-xl">{selectedCountry.flag}</span>
          <ChevronDown size={14} className="text-[var(--text-light)]" />
        </button>
        <input
          type="tel"
          inputMode="numeric"
          placeholder="+00 000 0000"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "flex-1 px-3 py-3.5 bg-[var(--surface)] border border-transparent border-l-0 rounded-r-[var(--radius-md)] text-[var(--text-primary)] placeholder:text-[var(--text-light)]",
            "focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20",
            error && "border-[var(--error)]"
          )}
        />
        {showDropdown && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-[var(--radius-md)] shadow-[var(--card-shadow-lg)] z-50 min-w-[160px]">
            {countries.map((country) => (
              <button
                key={country.code}
                onClick={() => {
                  setSelectedCountry(country);
                  setShowDropdown(false);
                }}
                className="flex items-center gap-2 w-full px-3 py-2.5 hover:bg-[var(--surface)] text-left transition-colors"
              >
                <span className="text-lg">{country.flag}</span>
                <span className="text-sm text-[var(--text-secondary)]">{country.name}</span>
                <span className="text-sm text-[var(--text-light)]">{country.code}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-sm text-[var(--error)]">{error}</p>}
    </div>
  );
}
