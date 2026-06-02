import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "E-postanızı Doğrulayın — cvhazırla",
  description: "Giriş bağlantısı e-posta adresinize gönderildi.",
};

export default function VerifyRequestPage() {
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

      <div className="relative z-10 w-full max-w-md text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.5)]">
            <span className="text-white font-bold">CV</span>
          </div>
          <span className="font-semibold text-white text-xl">
            cv<span className="gradient-text">hazırla</span>
          </span>
        </div>

        <div className="glass-card p-10" role="main">
          {/* Email icon */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600/20 to-cyan-600/20 border border-purple-500/20 flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-purple-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-white mb-3">
            E-postanızı kontrol edin
          </h1>

          <p className="text-slate-400 leading-relaxed mb-8">
            Giriş bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu
            (ve spam klasörünüzü) kontrol edin ve bağlantıya tıklayarak
            devam edin.
          </p>

          <div
            className="rounded-xl px-5 py-4 mb-8 text-left"
            style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}
          >
            <div className="flex gap-3 items-start">
              <svg className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-400 text-sm">
                Bağlantı{" "}
                <span className="text-white font-medium">24 saat</span>{" "}
                geçerlidir. Yalnızca bir kez kullanılabilir.
              </p>
            </div>
          </div>

          <Link
            href="/giris"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Giriş sayfasına dön
          </Link>
        </div>
      </div>
    </div>
  );
}
