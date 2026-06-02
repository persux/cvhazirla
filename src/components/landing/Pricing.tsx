"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const plans = [
  {
    name: "Ücretsiz",
    price: "₺0",
    period: "sonsuza kadar",
    description: "Portföyünü oluşturmak ve yayınlamak için her şey dahil",
    features: [
      { text: "AI röportaj ile portföy oluşturma", included: true },
      { text: "Ücretsiz subdomain (ad.cvhazirla.app)", included: true },
      { text: "3 tema seçeneği", included: true },
      { text: "Temel analitik", included: true },
      { text: "SEO optimizasyonu", included: true },
      { text: "Özel domain bağlama", included: false },
      { text: "CV PDF indirme", included: false },
    ],
    cta: "Ücretsiz Başla",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₺99",
    period: "/ ay",
    description: "Kendi domain'in, gelişmiş analitik ve öncelikli destek",
    features: [
      { text: "Ücretsiz plandaki her şey", included: true },
      { text: "Özel domain bağlama", included: true },
      { text: "Tüm premium temalar", included: true },
      { text: "Detaylı analitik & ziyaretçi haritası", included: true },
      { text: "CV PDF indirme", included: true },
      { text: "Öncelikli destek", included: true },
      { text: "Domain yenileme hatırlatmaları", included: true },
    ],
    cta: "Pro'ya Geç",
    highlighted: true,
    badge: "En Popüler",
  },
];

export function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".price-card");
    if (!cards) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.15 },
    );
    cards.forEach((c, i) => {
      c.style.opacity = "0";
      c.style.transform = "translateY(40px)";
      c.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;
      obs.observe(c);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="fiyatlandirma" ref={sectionRef} className="py-32 px-6 relative" aria-labelledby="pricing-heading">
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-6">
            Fiyatlandırma
          </div>
          <h2 id="pricing-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
            Basit ve{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              şeffaf fiyatlar
            </span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Portföyünü oluşturmak tamamen ücretsiz. Sadece gelişmiş özellikler için ödeme yaparsın.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="price-card relative rounded-2xl p-8"
              style={{
                background: plan.highlighted ? "rgba(124,58,237,0.08)" : "rgba(255,255,255,0.04)",
                border: plan.highlighted ? "1px solid rgba(124,58,237,0.35)" : "1px solid rgba(255,255,255,0.08)",
                boxShadow: plan.highlighted ? "0 0 40px rgba(124,58,237,0.12)" : "none",
              }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="text-white text-xs font-semibold px-4 py-1.5 rounded-full"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-sm">{plan.description}</p>
              </div>

              <div className="flex items-end gap-2 mb-8">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                <span className="text-slate-400 text-sm mb-1">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8" aria-label={`${plan.name} özellikleri`}>
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`w-4 h-4 shrink-0 ${f.included ? "text-emerald-400" : "text-slate-700"}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                    >
                      {f.included
                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      }
                    </svg>
                    <span className={f.included ? "text-slate-300" : "text-slate-600 line-through"}>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href="/giris">
                <button
                  className="w-full h-12 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={plan.highlighted
                    ? { background: "linear-gradient(135deg,#7c3aed,#6366f1)", color: "white", boxShadow: "0 0 20px rgba(124,58,237,0.3)" }
                    : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "white" }
                  }
                >
                  {plan.cta}
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
          {["Kredi kartı gerekmez", "İstediğin zaman iptal et", "SSL şifreleme", "KVKK uyumlu"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
