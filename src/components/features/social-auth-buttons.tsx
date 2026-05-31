"use client";

import { Button } from "@/components/ui/button";

interface SocialAuthButtonsProps {
  onGoogle: () => void;
  onFacebook: () => void;
}

export function SocialAuthButtons({ onGoogle, onFacebook }: SocialAuthButtonsProps) {
  return (
    <div className="flex gap-3">
      <Button variant="google" size="sm" className="flex-1 text-xs" onClick={onGoogle}>
        GOOGLE
      </Button>
      <Button variant="facebook" size="sm" className="flex-1 text-xs" onClick={onFacebook}>
        FACEBOOK
      </Button>
    </div>
  );
}
