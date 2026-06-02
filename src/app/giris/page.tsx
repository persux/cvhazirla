import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Giriş Yap",
  description: "cvhazırla hesabınıza giriş yapın",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background glows */}
      <div
        className="glow-blob w-[500px] h-[500px] -top-40 -left-40 opacity-20"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="glow-blob w-[400px] h-[400px] -bottom-40 -right-40 opacity-15"
        style={{ background: "radial-gradient(circle, #06b6d4, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.5)]">
              <span className="text-white font-bold">CV</span>
            </div>
            <span className="font-semibold text-white text-xl">
              cv<span className="gradient-text">hazırla</span>
            </span>
          </div>
        </div>

        <Suspense fallback={
          <div className="glass-card p-8 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
          </div>
        }>
          <AuthCard />
        </Suspense>
      </div>
    </div>
  );
}
