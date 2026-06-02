"use client";

import { useRef, useState, useEffect } from "react";

const samples = [
  {
    name: "Ahmet Yılmaz",
    title: "Senior Frontend Engineer",
    company: "Stripe",
    skills: ["React", "TypeScript", "Node.js"],
    theme: "Aurora",
    gradient: "linear-gradient(135deg, #7c3aed, #6366f1)",
    avatar: "AY",
    views: "1.2K",
    subdomain: "ahmetyilmaz",
    location: "İstanbul",
    experience: "5 yıl",
  },
  {
    name: "Zeynep Kaya",
    title: "Product Designer",
    company: "Figma",
    skills: ["UI/UX", "Figma", "Motion"],
    theme: "Glass",
    gradient: "linear-gradient(135deg, #06b6d4, #6366f1)",
    avatar: "ZK",
    views: "890",
    subdomain: "zeynepkaya",
    location: "Ankara",
    experience: "4 yıl",
  },
  {
    name: "Burak Demir",
    title: "Data Scientist",
    company: "Google",
    skills: ["Python", "TensorFlow", "SQL"],
    theme: "Minimal",
    gradient: "linear-gradient(135deg, #059669, #0891b2)",
    avatar: "BD",
    views: "2.1K",
    subdomain: "burakdemir",
    location: "İzmir",
    experience: "6 yıl",
  },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -14;
    setStyle({ transform: `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) scale(1.03)`, transition: "transform 0.12s ease" });
  };
  const onLeave = () => setStyle({ transform: "perspective(800px) rotateX(0) rotateY(0) scale(1)", transition: "transform 0.4s ease" });

  return (
    <div ref={cardRef} className={className} style={style} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

export function SamplePortfolios() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".sample-card");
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
      { threshold: 0.1 },
    );
    cards.forEach((c, i) => {
      c.style.opacity = "0";
      c.style.transform = "translateY(50px)";
      c.style.transition = `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`;
      obs.observe(c);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="ornekler" ref={sectionRef} className="py-32 px-6" aria-labelledby="samples-heading">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm mb-6">
            Örnek Portföyler
          </div>
          <h2 id="samples-heading" className="text-4xl md:text-5xl font-bold text-white mb-5">
            Seninki de böyle{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              görünebilir
            </span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Kullanıcılarımızın oluşturduğu portföy sitelerinden örnekler. 3 farklı tema seçeneği mevcut.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {samples.map((s) => (
            <TiltCard key={s.name} className="sample-card cursor-pointer">
              <div
                className="rounded-2xl overflow-hidden border border-white/8 hover:border-white/16 transition-colors duration-300"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                {/* Header gradient */}
                <div className="relative h-36 overflow-hidden" style={{ background: s.gradient }}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} aria-hidden="true" />
                  <div className="absolute bottom-0 left-0 right-0 h-20" style={{ background: "linear-gradient(to bottom, transparent, rgba(10,10,22,0.9))" }} aria-hidden="true" />
                  {/* Avatar */}
                  <div className="absolute bottom-3 left-5 w-14 h-14 rounded-xl border-2 border-white/20 flex items-center justify-center text-white font-bold text-xl" style={{ background: s.gradient }} aria-label={`${s.name} avatarı`}>
                    {s.avatar}
                  </div>
                  {/* Theme badge */}
                  <div className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full text-white/80 border border-white/20" style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(8px)" }}>
                    {s.theme} Tema
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="text-white font-semibold text-base">{s.name}</h3>
                      <p className="text-slate-400 text-sm">{s.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-2 mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {s.location}
                    </span>
                    <span>·</span>
                    <span>{s.company}</span>
                    <span>·</span>
                    <span>{s.experience}</span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {s.skills.map((skill) => (
                      <span key={skill} className="text-xs px-2 py-1 rounded-md text-slate-300" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-xs text-slate-600 font-mono">{s.subdomain}.cvhazirla.app</span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      {s.views}
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Feature grid below */}
        <div className="mt-16 grid md:grid-cols-4 gap-4">
          {[
            { icon: "🎨", title: "3 Premium Tema", desc: "Aurora, Glass, Minimal" },
            { icon: "🔍", title: "SEO Hazır", desc: "Meta, Open Graph, sitemap" },
            { icon: "📱", title: "Mobil Mükemmel", desc: "Tüm ekran boyutları" },
            { icon: "⚡", title: "Hızlı Yükleme", desc: "SSR + edge cache" },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl p-4 flex items-start gap-3 border border-white/6"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <span className="text-xl shrink-0" aria-hidden="true">{f.icon}</span>
              <div>
                <p className="text-white text-sm font-medium">{f.title}</p>
                <p className="text-slate-500 text-xs mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
