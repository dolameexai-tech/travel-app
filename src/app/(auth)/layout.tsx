import { MobileLayout } from "@/components/layout/mobile-layout";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <MobileLayout>{children}</MobileLayout>;
}
