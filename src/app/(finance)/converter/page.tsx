"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

const currencies = [
  { code: "USD", flag: "🇺🇸", name: "US Dollar" },
  { code: "EUR", flag: "🇪🇺", name: "Euro" },
  { code: "GBP", flag: "🇬🇧", name: "British Pound" },
  { code: "THB", flag: "🇹🇭", name: "Thai Baht" },
  { code: "JPY", flag: "🇯🇵", name: "Japanese Yen" },
];

export default function ConverterPage() {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [amount, setAmount] = useState("1");
  const [rate] = useState(0.70);

  const convertedAmount = (parseFloat(amount || "0") * rate).toFixed(2);

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Converter" showBack />

      {/* From */}
      <div className="bg-[var(--surface)] rounded-[var(--radius-lg)] p-4 mb-2">
        <div className="flex items-center justify-between mb-3">
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="bg-transparent text-lg font-bold focus:outline-none"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
            ))}
          </select>
        </div>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="text-3xl font-bold bg-transparent w-full focus:outline-none"
          placeholder="0"
        />
      </div>

      {/* Swap button */}
      <div className="flex justify-center -my-3 z-10 relative">
        <button
          onClick={swap}
          className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white shadow-lg"
        >
          <ArrowUpDown size={18} />
        </button>
      </div>

      {/* To */}
      <div className="bg-[var(--primary-light)] rounded-[var(--radius-lg)] p-4 mt-2 mb-6">
        <div className="flex items-center justify-between mb-3">
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="bg-transparent text-lg font-bold focus:outline-none"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
            ))}
          </select>
        </div>
        <p className="text-3xl font-bold text-[var(--primary)]">{convertedAmount}</p>
      </div>

      {/* Rate info */}
      <div className="bg-[var(--surface)] rounded-[var(--radius-md)] p-4 mb-6">
        <p className="text-sm text-center">
          <span className="font-bold">1 {fromCurrency}</span>
          <span className="text-[var(--text-light)]"> = </span>
          <span className="font-bold text-[var(--primary)]">{rate} {toCurrency}</span>
        </p>
        <p className="text-xs text-center text-[var(--text-light)] mt-1">
          In 24 past months
        </p>
        <div className="flex justify-between mt-3 text-xs text-[var(--text-secondary)]">
          <div><span className="text-[var(--text-light)]">Fee:</span> 0.45 {toCurrency}</div>
          <div><span className="text-[var(--text-light)]">Amount converted:</span> $81.00 {toCurrency}</div>
        </div>
        <div className="flex justify-between text-xs text-[var(--text-secondary)]">
          <div><span className="text-[var(--text-light)]">Rate:</span> 0.7%</div>
        </div>
      </div>

      <Button size="full">Continue</Button>
    </div>
  );
}
