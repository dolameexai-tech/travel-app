"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "google" | "facebook";
  size?: "sm" | "md" | "lg" | "full";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, disabled, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";

    const variants = {
      primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] rounded-[var(--radius-md)]",
      secondary: "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-dark)] rounded-[var(--radius-md)]",
      outline: "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary-light)] rounded-[var(--radius-md)]",
      ghost: "text-[var(--primary)] hover:bg-[var(--primary-light)] rounded-[var(--radius-md)]",
      google: "bg-[var(--google)] text-white hover:opacity-90 rounded-[var(--radius-sm)]",
      facebook: "bg-[var(--facebook)] text-white hover:opacity-90 rounded-[var(--radius-sm)]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
      full: "w-full px-6 py-4 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
