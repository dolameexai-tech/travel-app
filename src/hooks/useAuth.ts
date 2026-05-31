"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { onAuthChange, mapFirebaseUser, logout as firebaseLogout } from "@/lib/auth";

export function useAuth(requireAuth = false) {
  const { user, isLoading, isAuthenticated, setUser, setLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthChange(async (fbUser) => {
      if (fbUser) {
        try {
          const appUser = await mapFirebaseUser(fbUser);
          setUser(appUser);
        } catch {
          // If Firebase isn't configured, use demo mode
          setUser({
            id: "demo",
            fullName: "Matt Revas",
            email: "matt@traveler.com",
            isVerified: true,
            createdAt: new Date(),
          });
        }
      } else {
        setUser(null);
        if (requireAuth) {
          router.push("/login");
        }
      }
    });

    // If Firebase isn't configured, auto-set demo user after timeout
    const timeout = setTimeout(() => {
      if (isLoading) {
        setUser({
          id: "demo",
          fullName: "Matt Revas",
          email: "matt@traveler.com",
          isVerified: true,
          createdAt: new Date(),
        });
      }
    }, 2000);

    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, [requireAuth, router, setUser, setLoading, isLoading]);

  const logout = async () => {
    try {
      await firebaseLogout();
    } catch {
      // Demo mode
    }
    setUser(null);
    router.push("/login");
  };

  return { user, isLoading, isAuthenticated, logout };
}
