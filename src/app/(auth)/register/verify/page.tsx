"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { OTPInput } from "@/components/ui/otp-input";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";

export default function VerifyCodePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [timer, setTimer] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const recaptchaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTimer = (s: number) => {
    const min = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

  const handleComplete = (code: string) => {
    setOtp(code);
    setError("");
  };

  const handleVerify = async () => {
    if (!otp || otp.length < 4) return;
    setIsVerifying(true);
    setError("");
    // Simulate verification (real: use confirmationResult.confirm(otp))
    await new Promise((r) => setTimeout(r, 1500));
    setIsVerifying(false);
    router.push("/success");
  };

  const handleResend = () => {
    setTimer(120);
    setCanResend(false);
    setError("");
  };

  const phone = user?.phone || "+00 000 0000";

  return (
    <div className="pb-8 page-transition">
      <Header title="" showBack />

      <div className="pt-4">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Verify Code</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-8 leading-relaxed">
          Check Your SMS Inbox, We Have Sent You The Code At{" "}
          <span className="font-bold text-[var(--text-primary)]">{phone}</span>
        </p>

        <OTPInput length={4} onComplete={handleComplete} error={!!error} />

        {error && (
          <p className="text-sm text-[var(--error)] text-center mt-4">{error}</p>
        )}

        {/* Timer */}
        <div className="mt-8 text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-[var(--primary-light)] px-4 py-2 rounded-full">
            <span className="text-[var(--primary)] font-mono font-bold text-lg">
              {formatTimer(timer)}
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            This session will end in {Math.floor(timer / 60)} minute{Math.floor(timer / 60) !== 1 ? "s" : ""}
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            {"Didn't receive a code? "}
            <button
              onClick={handleResend}
              disabled={!canResend}
              className={`font-semibold transition-colors ${
                canResend
                  ? "text-[var(--primary)] hover:underline"
                  : "text-[var(--text-light)] cursor-not-allowed"
              }`}
            >
              Resend Code
            </button>
          </p>
        </div>

        <Button
          size="full"
          className="mt-8"
          disabled={otp.length < 4}
          isLoading={isVerifying}
          onClick={handleVerify}
        >
          Verify
        </Button>
      </div>

      {/* Invisible reCAPTCHA container */}
      <div ref={recaptchaRef} id="recaptcha-container" />
    </div>
  );
}
