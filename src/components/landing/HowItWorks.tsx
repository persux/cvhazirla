"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    icon: "🤖",
    title: "Yapay Zeka Sana Sorar",
    description: "Akıllı asistanımız adım adım sorular sorar: deneyimlerin, eğitimin, projeler, beceriler. Sohbet eder gibi, 5 dakikada bitirirsin.",
    color: "rgba(124,58,237,0.12)",
    border: "rgba(124,58,237,0.25)",
    accent: "#a78bfa",
    tags: ["Deneyim", "Eğitim", "Beceriler", "Projeler"],
  },
  {
    number: "02",
    icon: "✨",
    title: "AI Portföyünü Oluşturur",
    description: "Verdiğin cevaplardan profesyonel içerik üretilir. Özgeçmiş metinleri, başlıklar, SEO etiketleri — hepsi otomatik.",
    color: "rgba(99,102,241,0.12)",
    border: "rgba(99,102,241,0.25)",
    accent: "#818cf8",
    tags: ["SEO Optimizasyonu", "Profesyonel Metin", "3 Tema"],
  },
  {
    number: "03",
    icon: "🚀",
    title: "Kendi Alan Adında Yayınla",
    description: "Tek tıkla sana özel subdomain'de yayına girer. İstersen kendi domain'ini de bağlayabilirsin. Bio'na ekle, işverenlere gönder.",
    color: "rgba(6,182,212,0.1)",
    border: "rgba(6,182,212,0.22)",
    accent: "#22d3ee",
    tags: ["Ücretsiz Subdomain", "Özel Domain", "Tek Tıkla"],
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".how-step");
    if (!cards) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.15 },
    );

    cards.forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(40px)";
      card.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;
      obs.observe(card);
    });

    return () => obs.disconnect();
  }, []);

  return (
    <section id="nasil-calisir" ref={sectionRef} className="py-32 px-6" aria-labelledby="how-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-6">
            Nasıl Çalışır?
          </div>
          <h2 id="how-heading" className="text-4xl md:text-5xl font-bold text-white mb-5">
            3 adımda{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              profesyonel portföy
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Karmaşık araçlara gerek yok. Yapay zeka her şeyi halleder.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-[calc(16.6%+24px)] right-[calc(16.6%+24px)] h-px" style={{ background: "linear-gradient(90deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))" }} aria-hidden="true" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="how-step relative rounded-2xl p-8 group hover:-translate-y-1 transition-transform duration-300"
              style={{ background: step.color, border: `1px solid ${step.border}` }}
            >
              {/* Number watermark */}
              <div
                className="absolute top-4 right-5 text-7xl font-black select-none"
                style={{ color: step.accent, opacity: 0.08 }}
                aria-hidden="true"
              >
                {step.number}
              </div>

              {/* Step dot with line */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: `${step.accent}20`, border: `1px solid ${step.accent}40` }}
                  aria-hidden="true"
                >
                  {step.icon}
                </div>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: step.accent, color: "#0a0a16" }}>
                  {i + 1}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-5 text-sm">{step.description}</p>

              <div className="flex flex-wrap gap-2">
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: `${step.accent}15`, color: step.accent, border: `1px solid ${step.accent}25` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div
          className="mt-16 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-purple-500/15"
          style={{ background: "rgba(124,58,237,0.06)" }}
        >
          <div>
            <p className="text-white font-semibold text-lg">Hazır mısın? 5 dakikan var.</p>
            <p className="text-slate-400 text-sm mt-1">Binlerce profesyonel portföyünü zaten oluşturdu.</p>
          </div>
          <a
            href="/giris"
            className="h-12 px-8 rounded-full font-semibold text-white text-sm flex items-center gap-2 transition-all duration-200 hover:scale-[1.03] shrink-0"
            style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)", boxShadow: "0 0 20px rgba(124,58,237,0.3)" }}
          >
            Hemen Başla
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
