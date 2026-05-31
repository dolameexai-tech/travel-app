"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { OTPInput } from "@/components/ui/otp-input";

export default function VerifyCodePage() {
  const router = useRouter();
  const [timer, setTimer] = useState(120);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTimer = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleComplete = (otp: string) => {
    console.log("OTP:", otp);
    setTimeout(() => router.push("/success"), 500);
  };

  const handleResend = () => {
    setTimer(120);
    setCanResend(false);
  };

  return (
    <div className="pb-8 page-transition">
      <Header title="" showBack />

      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">Verify Code</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8">
        Check Your Sms Inbox, We Have Sent You The Code At{" "}
        <span className="font-bold text-[var(--text-primary)]">+00 000 0000</span>
      </p>

      <OTPInput length={4} onComplete={handleComplete} />

      <div className="mt-6 text-center">
        <p className="text-sm text-[var(--primary)] font-mono font-semibold">
          {formatTimer(timer)}
        </p>
        <p className="text-sm text-[var(--text-secondary)] mt-3">
          This Session Will End In 02 Minutes.
        </p>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          {"Didn't Receive A Code? "}
          <button
            onClick={handleResend}
            disabled={!canResend}
            className={`font-semibold ${canResend ? "text-[var(--primary)] hover:underline" : "text-[var(--text-light)]"}`}
          >
            Resend Code
          </button>
        </p>
      </div>
    </div>
  );
}
