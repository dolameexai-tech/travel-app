"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialAuthButtons } from "@/components/features/social-auth-buttons";
import { User, Mail, Lock } from "lucide-react";
import { registerWithEmail, signInWithGoogle, signInWithFacebook } from "@/lib/auth";
import { useAuthStore } from "@/store/auth-store";


export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isFormValid = form.fullName && form.email && form.password && form.confirmPassword && form.password === form.confirmPassword;

  const handleRegister = async () => {
    if (!isFormValid) return;
    setIsLoading(true);
    setError("");
    try {
      const user = await registerWithEmail(form.email, form.password, form.fullName);
      setUser(user);
      router.push("/register/phone");
    } catch (err: unknown) {
      // Demo mode fallback
      setUser({
        id: "demo",
        fullName: form.fullName,
        email: form.email,
        isVerified: false,
        createdAt: new Date(),
      });
      router.push("/register/phone");
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const user = await signInWithGoogle();
      setUser(user);
      router.push("/success");
    } catch {
      setUser({ id: "demo", fullName: "Google User", email: "google@demo.com", isVerified: true, createdAt: new Date() });
      router.push("/success");
    }
  };

  const handleFacebookSignUp = async () => {
    try {
      const user = await signInWithFacebook();
      setUser(user);
      router.push("/success");
    } catch {
      setUser({ id: "demo", fullName: "Facebook User", email: "fb@demo.com", isVerified: true, createdAt: new Date() });
      router.push("/success");
    }
  };

  return (
    <div
     
     
     
      className="pt-12 pb-8"
    >
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-8">
        Register
      </h1>

      <div>
        <SocialAuthButtons onGoogle={handleGoogleSignUp} onFacebook={handleFacebookSignUp} />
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
          <Input placeholder="Full Name" icon={<User size={18} />} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div>
          <Input type="email" placeholder="Enter Email / Phone Number" icon={<Mail size={18} />} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <Input placeholder="Password" isPassword icon={<Lock size={18} />} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <div>
          <Input placeholder="Confirm Password" isPassword icon={<Lock size={18} />} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} error={form.confirmPassword && form.password !== form.confirmPassword ? "Passwords do not match" : undefined} />
        </div>
      </div>

      <div>
        <Button size="full" className="mt-8" disabled={!isFormValid} isLoading={isLoading} onClick={handleRegister}>
          Register
        </Button>
      </div>

      <p className="text-center mt-6 text-sm text-[var(--text-secondary)]">
        Already Have An Account?{" "}
        <Link href="/login" className="text-[var(--primary)] font-semibold hover:underline">LOGIN</Link>
      </p>
    </div>
  );
}
