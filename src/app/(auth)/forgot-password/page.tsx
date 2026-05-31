"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/layout/header";
import { Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
    }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center page-transition">
        <div className="w-20 h-20 bg-[var(--primary-light)] rounded-full flex items-center justify-center mb-6">
          <Mail size={40} className="text-[var(--primary)]" />
        </div>
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Email Sent!</h2>
        <p className="text-sm text-[var(--text-secondary)] max-w-[260px]">
          We have sent a password reset link to your email.
        </p>
        <Button size="full" className="mt-8" onClick={() => router.push("/login")}>
          Back to Login
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-8 page-transition">
      <Header title="" showBack />

      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">Forget Password</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8">
        Please Enter Your{" "}
        <span className="font-bold text-[var(--text-primary)]">Email Adress / Phone Number</span>{" "}
        To Reset Your Password
      </p>

      <Input
        type="email"
        placeholder="Enter Email / Phone Number"
        icon={<Mail size={18} />}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button
        size="full"
        className="mt-8"
        disabled={!email}
        isLoading={isLoading}
        onClick={handleSend}
      >
        Send
      </Button>
    </div>
  );
}
