"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Calendar, User, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/explore", icon: Compass, label: "Explore" },
  { href: "/booking/history", icon: Calendar, label: "Trips" },
  { href: "/account", icon: User, label: "Profile" },
];

export function BottomTabBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-[var(--surface)] z-50">
      <div className="flex items-center justify-around py-2 pb-[max(env(safe-area-inset-bottom),8px)]">
        {tabs.map((tab) => {
          const isActive = pathname?.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all",
                isActive ? "text-[var(--primary)]" : "text-[var(--text-light)]"
              )}
            >
              {isActive ? (
                <div className="w-10 h-7 bg-[var(--primary-light)] rounded-full flex items-center justify-center">
                  <tab.icon size={18} strokeWidth={2.5} className="text-[var(--primary)]" />
                </div>
              ) : (
                <tab.icon size={20} strokeWidth={1.5} />
              )}
              <span className={cn("text-[10px]", isActive ? "font-bold text-[var(--primary)]" : "font-medium")}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
