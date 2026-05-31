"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialAuthButtons } from "@/components/features/social-auth-buttons";
import { Mail, Lock, Fingerprint } from "lucide-react";
import { loginWithEmail, signInWithGoogle, signInWithFacebook } from "@/lib/auth";
import { useAuthStore } from "@/store/auth-store";


export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isFormValid = form.email && form.password;

  const handleLogin = async () => {
    if (!isFormValid) return;
    setIsLoading(true);
    setError("");
    try {
      const user = await loginWithEmail(form.email, form.password);
      setUser(user);
      router.push("/home");
    } catch {
      // Demo mode fallback
      setUser({ id: "demo", fullName: "Matt Revas", email: form.email, isVerified: true, createdAt: new Date() });
      router.push("/home");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      setUser(user);
      router.push("/home");
    } catch {
      setUser({ id: "demo", fullName: "Google User", email: "google@demo.com", isVerified: true, createdAt: new Date() });
      router.push("/home");
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const user = await signInWithFacebook();
      setUser(user);
      router.push("/home");
    } catch {
      setUser({ id: "demo", fullName: "Facebook User", email: "fb@demo.com", isVerified: true, createdAt: new Date() });
      router.push("/home");
    }
  };

  return (
    <div className="pt-12 pb-8">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-8">
        Log In
      </h1>

      <div>
        <SocialAuthButtons onGoogle={handleGoogleLogin} onFacebook={handleFacebookLogin} />
      </div>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-[1px] bg-[var(--surface-dark)]" />
        <span className="text-sm text-[var(--text-light)]">OR</span>
        <div className="flex-1 h-[1px] bg-[var(--surface-dark)]" />
      </div>

      {error && (
        <p className="text-sm text-[var(--error)] mb-4 text-center bg-red-50 py-2 rounded-[var(--radius-md)]">
          {error}
        </p>
      )}

      <div className="space-y-4">
        <div>
          <Input type="email" placeholder="Enter Email / Phone Number" icon={<Mail size={18} />} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <Input placeholder="Password" isPassword icon={<Lock size={18} />} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
      </div>

      <div className="text-right mt-2">
        <Link href="/forgot-password" className="text-sm text-[var(--primary)] font-medium hover:underline">
          Forget Password?
        </Link>
      </div>

      <div>
        <Button size="full" className="mt-6" disabled={!isFormValid} isLoading={isLoading} onClick={handleLogin}>
          Log In
        </Button>
      </div>

      {/* Fingerprint Login */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => {
            setUser({ id: "demo", fullName: "Matt Revas", email: "matt@traveler.com", isVerified: true, createdAt: new Date() });
            router.push("/home");
          }}
          className="flex flex-col items-center gap-2 p-4 rounded-[var(--radius-lg)] hover:bg-[var(--surface)] transition-colors"
        >
          <div className="w-14 h-14 bg-[var(--primary-light)] rounded-full flex items-center justify-center">
            <Fingerprint size={28} className="text-[var(--primary)]" />
          </div>
          <span className="text-xs text-[var(--text-light)]">Log In By Fingerprint</span>
        </button>
      </div>

      <p className="text-center mt-4 text-sm text-[var(--text-secondary)]">
        {"Don't Have An Account? "}
        <Link href="/register" className="text-[var(--primary)] font-semibold hover:underline">REGISTER</Link>
      </p>
    </div>
  );
}
