"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CrystalScene } from "@/components/3d/CrystalScene";

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lightweight CSS animation — no GSAP needed for simple fade-in
    const els = [
      { el: titleRef.current, delay: 100 },
      { el: subtitleRef.current, delay: 250 },
      { el: ctaRef.current, delay: 380 },
      { el: statsRef.current, delay: 500 },
      { el: rightRef.current, delay: 600 },
    ];

    els.forEach(({ el, delay }) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = `opacity 0.7s ease, transform 0.7s ease`;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, delay);
    });

    // Count-up
    const statEls = statsRef.current?.querySelectorAll("[data-count]");
    statEls?.forEach((el) => {
      const target = parseInt(el.getAttribute("data-count") ?? "0");
      let current = 0;
      const step = target / 60;
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.round(current).toLocaleString("tr-TR") + (el.getAttribute("data-suffix") ?? "");
        if (current >= target) clearInterval(interval);
      }, 25);
    });
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      aria-label="Ana bölüm"
    >
      <CrystalScene />

      {/* Hard vignette at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #0a0a16)" }}
        aria-hidden="true"
      />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left column ── */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-sm mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" aria-hidden="true" />
              Yapay Zeka Destekli Portföy Oluşturucu
            </div>

            {/* Heading */}
            <h1
              ref={titleRef}
              className="text-5xl md:text-6xl xl:text-7xl font-bold text-white leading-[1.0] tracking-tight mb-6"
            >
              5 dakikada{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #6366f1 45%, #06b6d4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                kendi alan adında
              </span>
              <br />portföy sitesi
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed"
            >
              Yapay zeka sana sorular sorar, sen cevaplarsın. Dakikalar içinde{" "}
              <span className="text-white font-medium">adsoyad.cvhazirla.app</span> adresinde
              yayınlanan profesyonel portföy sitene kavuşursun.
            </p>

            {/* CTA */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
              <Link href="/giris">
                <button
                  className="h-14 px-8 rounded-full font-semibold text-white text-base flex items-center gap-2.5 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #6366f1, #06b6d4)",
                    boxShadow: "0 0 30px rgba(124,58,237,0.45)",
                  }}
                >
                  Ücretsiz Başla
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </Link>
              <Link href="#ornekler">
                <button className="h-14 px-8 rounded-full font-medium text-slate-300 text-base border border-white/12 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Demo İzle
                </button>
              </Link>
            </div>

            <p className="mt-4 text-xs text-slate-600">
              Kredi kartı gerekmez · 2 dakikada tamamlan · Hemen yayınla
            </p>

            {/* Stats */}
            <div ref={statsRef} className="mt-12 flex items-center gap-10">
              {[
                { count: 5000, suffix: "+", label: "Oluşturulan portföy" },
                { count: 98, suffix: "%", label: "Memnuniyet" },
                { count: 3, suffix: "dk", label: "Ortalama süre" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-2xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                    data-count={s.count}
                    data-suffix={s.suffix}
                  >
                    0{s.suffix}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: floating UI preview ── */}
          <div ref={rightRef} className="hidden lg:flex items-center justify-center relative">
            {/* Glow behind */}
            <div
              className="absolute inset-0 rounded-3xl opacity-30 blur-3xl"
              style={{ background: "radial-gradient(ellipse at center, #7c3aed 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative w-full max-w-sm space-y-3">
              {/* AI Chat window */}
              <div
                className="rounded-2xl p-5 border border-white/10 backdrop-blur-xl"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-red-400" aria-hidden="true" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" aria-hidden="true" />
                  <div className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                  <span className="ml-2 text-xs text-slate-500">cvhazırla — AI Röportaj</span>
                </div>

                {/* AI message */}
                <div className="flex gap-3 mb-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
                    aria-hidden="true"
                  >
                    🤖
                  </div>
                  <div
                    className="flex-1 rounded-xl rounded-tl-none p-3 text-sm text-white"
                    style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.2)" }}
                  >
                    Merhaba Ahmet! 👋 En son çalıştığın pozisyonu anlatır mısın?
                  </div>
                </div>

                {/* User message */}
                <div className="flex gap-3 mb-3 justify-end">
                  <div
                    className="rounded-xl rounded-tr-none p-3 text-sm text-white max-w-[80%]"
                    style={{ background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.2)" }}
                  >
                    Stripe&apos;da Senior Frontend Engineer olarak 3 yıl çalıştım.
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white shrink-0" aria-hidden="true">
                    AY
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex gap-3 items-end">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
                    aria-hidden="true"
                  >
                    🤖
                  </div>
                  <div
                    className="rounded-xl rounded-tl-none px-4 py-3"
                    style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.15)" }}
                  >
                    <div className="flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0ms" }} aria-hidden="true" />
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} aria-hidden="true" />
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "300ms" }} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-4 pt-3 border-t border-white/5">
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>İlerleme</span>
                    <span>4 / 9 adım</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "44%",
                        background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Live preview card */}
              <div
                className="rounded-2xl p-4 border border-white/8 backdrop-blur-xl flex items-center gap-4"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shrink-0" aria-hidden="true">
                  AY
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold">Ahmet Yılmaz</p>
                  <p className="text-slate-400 text-xs">Senior Frontend Engineer</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span className="text-xs text-emerald-400">ahmetyilmaz.cvhazirla.app</span>
                  </div>
                </div>
                <div
                  className="text-xs font-medium px-3 py-1.5 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed22, #06b6d422)",
                    border: "1px solid rgba(124,58,237,0.3)",
                    color: "#a78bfa",
                  }}
                >
                  Yayında ✓
                </div>
              </div>

              {/* Domain badge */}
              <div
                className="rounded-xl px-4 py-3 flex items-center gap-3 border border-white/6"
                style={{ background: "rgba(6,182,212,0.06)" }}
              >
                <svg className="w-4 h-4 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="text-xs text-slate-400 flex-1">
                  <span className="text-white font-mono">ahmetyilmaz.cvhazirla.app</span>
                  {" "}— otomatik oluşturuldu
                </span>
                <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 z-20" aria-hidden="true">
        <span className="text-xs text-slate-500 uppercase tracking-widest">Keşfet</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-1.5 rounded-full bg-white/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
