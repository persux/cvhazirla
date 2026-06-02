"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      role="navigation"
      aria-label="Ana navigasyon"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0a16]/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "py-5",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="cvhazırla ana sayfa">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-[0_0_12px_rgba(124,58,237,0.5)]">
            <span className="text-white font-bold text-sm">CV</span>
          </div>
          <span className="font-semibold text-white text-lg tracking-tight">
            cv<span className="gradient-text">hazırla</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: "#nasil-calisir", label: "Nasıl Çalışır?" },
            { href: "#ornekler", label: "Örnekler" },
            { href: "#fiyatlandirma", label: "Fiyatlandırma" },
            { href: "#sss", label: "SSS" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/giris">
            <Button variant="ghost" size="sm">Giriş Yap</Button>
          </Link>
          <Link href="/giris">
            <Button size="sm">Ücretsiz Başla</Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Mobil menüyü aç"
          aria-expanded={mobileOpen}
          className="md:hidden p-2 text-slate-400 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <div className="w-5 space-y-1">
            <span className={cn("block h-0.5 bg-current transition-all", mobileOpen && "rotate-45 translate-y-1.5")} />
            <span className={cn("block h-0.5 bg-current transition-all", mobileOpen && "opacity-0")} />
            <span className={cn("block h-0.5 bg-current transition-all", mobileOpen && "-rotate-45 -translate-y-1.5")} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-6 rounded-2xl glass-card p-4 space-y-3">
          {[
            { href: "#nasil-calisir", label: "Nasıl Çalışır?" },
            { href: "#ornekler", label: "Örnekler" },
            { href: "#fiyatlandirma", label: "Fiyatlandırma" },
            { href: "#sss", label: "SSS" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block text-slate-300 py-2 hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex gap-2">
            <Link href="/giris" className="flex-1">
              <Button variant="secondary" size="sm" className="w-full">Giriş Yap</Button>
            </Link>
            <Link href="/giris" className="flex-1">
              <Button size="sm" className="w-full">Başla</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
