"use client";

import { Header } from "@/components/layout/header";
import { QrCode } from "lucide-react";

export default function ScanQRPage() {
  return (
    <div className="pt-2 pb-8 page-transition">
      <Header title="Scan QR Code" showBack />

      <div className="flex flex-col items-center justify-center mt-12">
        {/* QR Scanner frame */}
        <div className="relative w-64 h-64 mb-8">
          {/* Corner borders */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[var(--primary)] rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[var(--primary)] rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[var(--primary)] rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[var(--primary)] rounded-br-lg" />

          {/* Scanning line animation */}
          <div className="absolute top-4 left-4 right-4 h-0.5 bg-[var(--primary)] animate-scan" />

          {/* QR placeholder */}
          <div className="absolute inset-8 flex items-center justify-center">
            <QrCode size={120} className="text-[var(--surface-dark)]" />
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] text-center max-w-[240px]">
          Point your camera at a QR code to scan it
        </p>

        <style jsx>{`
          @keyframes scan {
            0%, 100% { top: 16px; }
            50% { top: calc(100% - 16px); }
          }
          .animate-scan {
            animation: scan 2s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
