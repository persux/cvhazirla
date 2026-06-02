"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const stats = [
  { value: "5.000+", label: "Oluşturulan portföy" },
  { value: "3 dk", label: "Ortalama tamamlama süresi" },
  { value: "%98", label: "Kullanıcı memnuniyeti" },
  { value: "0₺", label: "Başlangıç maliyeti" },
];

export function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0) scale(1)";
        }
      },
      { threshold: 0.15 },
    );
    card.style.opacity = "0";
    card.style.transform = "translateY(40px) scale(0.97)";
    card.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    obs.observe(card);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Animated background orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.14) 0%, transparent 65%)", filter: "blur(80px)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 65%)", filter: "blur(60px)" }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <div
          ref={cardRef}
          className="rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(124,58,237,0.2)",
            boxShadow: "0 0 60px rgba(124,58,237,0.1), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-32 h-32 pointer-events-none" style={{ background: "radial-gradient(circle at top left, rgba(124,58,237,0.15), transparent 70%)" }} aria-hidden="true" />
          <div className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none" style={{ background: "radial-gradient(circle at bottom right, rgba(6,182,212,0.12), transparent 70%)" }} aria-hidden="true" />

          {/* Icon */}
          <div className="relative inline-flex mb-8">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                boxShadow: "0 0 40px rgba(124,58,237,0.5)",
              }}
            >
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            {/* Pulse ring */}
            <div
              className="absolute inset-0 rounded-2xl animate-ping opacity-20"
              style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
              aria-hidden="true"
            />
          </div>

          <h2 id="cta-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
            Portföyün{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              5 dakika
            </span>
            {" "}uzağında
          </h2>

          <p className="text-slate-400 text-lg mb-4 max-w-xl mx-auto leading-relaxed">
            Google ile giriş yap, yapay zeka ile sohbet et, kendi alan adında yayınla.
            Karmaşık araç yok, tasarım bilgisi gerekmiyor.
          </p>

          {/* Social proof */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-sm text-slate-500">
            <div className="flex -space-x-2" aria-hidden="true">
              {["#7c3aed","#6366f1","#06b6d4","#059669","#d97706"].map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#0a0a16] flex items-center justify-center text-xs text-white font-bold"
                  style={{ background: c }}
                >
                  {["AY","ZK","BD","MÖ","SC"][i]}
                </div>
              ))}
            </div>
            <span>
              <span className="text-white font-medium">5.000+</span> kişi portföyünü oluşturdu
            </span>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link href="/giris">
              <button
                className="h-14 px-10 rounded-full font-semibold text-white text-base flex items-center gap-2.5 transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #6366f1, #06b6d4)",
                  boxShadow: "0 0 30px rgba(124,58,237,0.45)",
                  minWidth: "240px",
                  justifyContent: "center",
                }}
              >
                Hemen Ücretsiz Başla
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </Link>
            <Link href="#ornekler">
              <button
                className="h-14 px-8 rounded-full font-medium text-slate-300 text-base border border-white/12 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:text-white transition-all duration-200"
                style={{ minWidth: "180px" }}
              >
                Örneklere Bak
              </button>
            </Link>
          </div>

          <p className="text-xs text-slate-600">
            Kredi kartı gerekmez &middot; Sözleşme yok &middot; İstediğin zaman iptal et
          </p>

          {/* Stats row */}
          <div
            className="mt-12 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-2xl font-bold mb-1"
                  style={{
                    background: "linear-gradient(135deg,#a78bfa,#06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {s.value}
                </div>
                <div className="text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
