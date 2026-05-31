"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function SuccessPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center page-transition">
      {/* Check mark */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full border-4 border-[var(--primary)] flex items-center justify-center">
          <Check size={64} strokeWidth={3} className="text-[var(--primary)]" />
        </div>
      </div>

      <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-2">
        Congrats!
      </h1>

      <p className="text-[var(--text-secondary)]">
        Account Created Successfully
      </p>

      <div className="w-full mt-12">
        <Button size="full" onClick={() => router.push("/home")}>
          Get Started
        </Button>
      </div>
    </div>
  );
}
