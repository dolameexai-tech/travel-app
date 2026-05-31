"use client";

import { cn } from "@/lib/utils";

interface MobileLayoutProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function MobileLayout({ children, className, noPadding }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] flex justify-center">
      <div
        className={cn(
          "w-full max-w-[430px] min-h-screen bg-white relative",
          "shadow-[var(--card-shadow-lg)]",
          !noPadding && "px-6",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
