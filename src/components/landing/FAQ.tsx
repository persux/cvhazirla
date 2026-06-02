"use client";

import { useState, useRef, useEffect } from "react";

const faqs = [
  {
    q: "Portföy oluşturmak gerçekten ücretsiz mi?",
    a: "Evet, tam anlamıyla ücretsiz. Yapay zeka röportajı, portföy oluşturma ve ücretsiz subdomain ile yayınlama tamamen bedava. Yalnızca kendi domain'inizi bağlamak gibi premium özellikler için ücret alıyoruz.",
    icon: "💰",
  },
  {
    q: "Kendi domain'imi (örn. adsoyadin.com) bağlayabilir miyim?",
    a: "Evet! Pro planında DNS ayarlarından bir CNAME kaydı ekleyerek kendi domain'inizi cvhazırla portföyünüze yönlendirebilirsiniz. Adım adım rehber ve otomatik doğrulama sistemi süreci kolaylaştırır.",
    icon: "🌐",
  },
  {
    q: "AI hangi bilgileri sorar?",
    a: "Ad/soyad, meslek unvanı, iş deneyimleri, eğitim bilgileri, beceriler, projeler, iletişim bilgileri ve isteğe bağlı profil fotoğrafı. Tüm sohbet yaklaşık 5 dakika sürer.",
    icon: "🤖",
  },
  {
    q: "Portföyümü sonradan düzenleyebilir miyim?",
    a: "Kesinlikle. Dashboard'unuzdan metinleri, becerileri, projeleri, temanızı ve iletişim bilgilerinizi istediğiniz zaman güncelleyebilirsiniz. Her güncellemede portföyünüz otomatik yeniden yayınlanır.",
    icon: "✏️",
  },
  {
    q: "Verilerimi siler miyim? KVKK hakları nelerdir?",
    a: "Kişisel verilerinize tam erişim hakkına sahipsiniz. Dashboard > Ayarlar bölümünden verilerinizi JSON olarak indirebilir veya hesabınızı tamamen silebilirsiniz. KVKK'ya tam uyumluluk sağlıyoruz.",
    icon: "🔒",
  },
  {
    q: "Portföy sitem SEO açısından optimize mi?",
    a: "Evet. Her portföy SSR (server-side render) ile sunulur; meta etiketler, Open Graph, yapılandırılmış veri ve sitemap AI tarafından otomatik oluşturulur.",
    icon: "🔍",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>(".faq-item");
    if (!items) return;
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
    items.forEach((item, i) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(30px)";
      item.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
      obs.observe(item);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="sss" ref={sectionRef} className="py-32 px-6 relative" aria-labelledby="faq-heading">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)", filter: "blur(80px)" }}
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-6">
            SSS
          </div>
          <h2 id="faq-heading" className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sıkça Sorulan{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Sorular
            </span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Aklındaki sorunun cevabı burada yoksa bize ulaşabilirsin.
          </p>
        </div>

        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              role="listitem"
              className="faq-item rounded-2xl overflow-hidden border transition-all duration-300"
              style={{
                background: open === i ? "rgba(124,58,237,0.07)" : "rgba(255,255,255,0.04)",
                border: open === i ? "1px solid rgba(124,58,237,0.3)" : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 transition-colors duration-300"
                    style={{
                      background: open === i ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.05)",
                      border: open === i ? "1px solid rgba(124,58,237,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    }}
                    aria-hidden="true"
                  >
                    {faq.icon}
                  </span>
                  <span className="font-medium text-white text-sm md:text-base leading-snug">{faq.q}</span>
                </div>
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                  style={{
                    background: open === i ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.06)",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <svg
                    className="w-3.5 h-3.5"
                    style={{ color: open === i ? "#a78bfa" : "#64748b" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <div
                id={`faq-answer-${i}`}
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open === i ? "200px" : "0px" }}
              >
                <div className="px-6 pb-5 pl-[4.5rem]">
                  <p className="text-slate-400 leading-relaxed text-sm">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact nudge */}
        <div
          className="faq-item mt-8 rounded-2xl p-6 text-center border border-white/6"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <p className="text-slate-400 text-sm">
            Başka sorun mu var?{" "}
            <a
              href="mailto:destek@cvhazirla.app"
              className="text-purple-400 hover:text-purple-300 font-medium transition-colors duration-200 underline underline-offset-2"
            >
              destek@cvhazirla.app
            </a>
            {" "}adresine yaz, 24 saat içinde cevap alırsın.
          </p>
        </div>
      </div>
    </section>
  );
}
