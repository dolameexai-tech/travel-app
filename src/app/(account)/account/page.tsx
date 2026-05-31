"use client";

import { useRouter } from "next/navigation";
import { Settings, Shield, HelpCircle, LogOut, ChevronRight, QrCode, CreditCard, ArrowLeftRight, ArrowDownToLine, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

const menuItems = [
  { icon: Settings, label: "Preferences", href: "/edit-profile", color: "#E8F5EE" },
  { icon: Shield, label: "Account Security", href: "/verification", color: "#E3F0FF" },
  { icon: QrCode, label: "Scan QR Code", href: "/scan-qr", color: "#FFF3E3" },
  { icon: CreditCard, label: "Add New Card", href: "/add-card", color: "#FFE3E8" },
  { icon: RefreshCw, label: "Currency Converter", href: "/converter", color: "#F3E8FF" },
  { icon: ArrowLeftRight, label: "Transfer", href: "/transfer", color: "#E8F5EE" },
  { icon: ArrowDownToLine, label: "Withdraw", href: "/withdraw", color: "#E3F0FF" },
  { icon: HelpCircle, label: "Help", href: "#", color: "#FFF3E3" },
];

export default function AccountPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "MR";

  return (
    <div className="pt-8 page-transition">
      {/* Profile header */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] rounded-full flex items-center justify-center mb-3 text-white text-3xl font-bold shadow-lg">
          {initials}
        </div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">{user?.fullName || "Matt Revas"}</h2>
        <p className="text-sm text-[var(--text-light)]">{user?.email || "matt@traveler.com"}</p>
        <button
          onClick={() => router.push("/edit-profile")}
          className="mt-3 px-5 py-2 bg-[var(--primary)] text-white text-xs rounded-full font-semibold hover:bg-[var(--primary-dark)] transition-colors active:scale-95"
        >
          Edit Profile
        </button>
      </div>

      {/* Menu */}
      <Card variant="elevated" padding="none" className="overflow-hidden">
        {menuItems.map((item, index) => (
          <button
            key={item.label}
            onClick={() => router.push(item.href)}
            className={`flex items-center gap-3 w-full px-4 py-4 hover:bg-[var(--surface)] transition-colors active:scale-[0.98] ${
              index !== menuItems.length - 1 ? "border-b border-[var(--surface)]" : ""
            }`}
          >
            <div className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center" style={{ backgroundColor: item.color }}>
              <item.icon size={18} className="text-[var(--text-primary)]" />
            </div>
            <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
            <ChevronRight size={16} className="text-[var(--text-light)]" />
          </button>
        ))}
      </Card>

      {/* Logout */}
      <button
        onClick={logout}
        className="flex items-center gap-3 w-full px-4 py-4 mt-4 text-[var(--error)] hover:bg-red-50 rounded-[var(--radius-md)] transition-colors active:scale-[0.98]"
      >
        <LogOut size={20} />
        <span className="text-sm font-semibold">Logout</span>
      </button>
    </div>
  );
}
