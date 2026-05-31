"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  transparent?: boolean;
  className?: string;
}

export function Header({ title, showBack = true, rightAction, transparent, className }: HeaderProps) {
  const router = useRouter();

  return (
    <header
      className={cn(
        "flex items-center justify-between py-4 sticky top-0 z-40",
        transparent ? "bg-transparent" : "bg-white",
        className
      )}
    >
      <div className="w-10">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[var(--surface)] transition-colors"
          >
            <ArrowLeft size={22} />
          </button>
        )}
      </div>
      {title && (
        <h1 className="text-lg font-bold text-[var(--text-primary)]">{title}</h1>
      )}
      <div className="w-10 flex justify-end">{rightAction}</div>
    </header>
  );
}
