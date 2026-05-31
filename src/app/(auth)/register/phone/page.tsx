"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
import { Header } from "@/components/layout/header";

export default function RegisterPhonePage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    if (!phone) return;
    setIsLoading(true);
    setTimeout(() => {
      router.push("/register/verify");
    }, 1000);
  };

  return (
    <div className="pb-8 page-transition">
      <Header title="" showBack />

      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">Register</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8">
        Please Enter <span className="font-bold text-[var(--text-primary)]">Your Phone Number</span>, So We Can Verify You.
      </p>

      <PhoneInput value={phone} onChange={setPhone} />

      <Button
        size="full"
        className="mt-8"
        disabled={!phone}
        isLoading={isLoading}
        onClick={handleNext}
      >
        Next
      </Button>

      <p className="text-center mt-6 text-sm text-[var(--text-secondary)]">
        Already Have An Account?{" "}
        <Link href="/login" className="text-[var(--primary)] font-semibold hover:underline">
          LOGIN
        </Link>
      </p>
    </div>
  );
}
