"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

export default function EditProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "Matt Revas",
    email: "matt.revas@email.com",
    location: "New York, US",
    phone: "+1 234 567 8900",
    bio: "I love to travel the world",
    privacy: true,
  });

  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Edit Account" showBack />

      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-24 h-24 bg-[var(--primary)] rounded-full flex items-center justify-center text-white text-2xl font-bold">
            MR
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-[var(--primary-dark)] rounded-full flex items-center justify-center text-white">
            <Camera size={14} />
          </button>
        </div>
        <p className="absolute mt-[110px] text-xs text-[var(--primary)] font-medium">Change Profile Picture</p>
      </div>

      <div className="space-y-4 mt-12">
        <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <Input label="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <div>
          <label className="text-sm font-medium text-[var(--text-secondary)] mb-1.5 block">Bio</label>
          <textarea
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-4 py-3 bg-[var(--surface)] rounded-[var(--radius-md)] text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
          />
        </div>

        {/* Privacy toggle */}
        <div className="flex items-center justify-between py-2">
          <span className="text-sm font-medium">I agree to the Privacy Policy</span>
          <button
            onClick={() => setForm({ ...form, privacy: !form.privacy })}
            className={`w-12 h-6 rounded-full transition-colors relative ${form.privacy ? "bg-[var(--primary)]" : "bg-[var(--surface-dark)]"}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 transition-transform ${form.privacy ? "translate-x-6" : "translate-x-0.5"}`} />
          </button>
        </div>
      </div>

      <Button size="full" className="mt-6" onClick={() => router.back()}>
        Save Changes
      </Button>
    </div>
  );
}
