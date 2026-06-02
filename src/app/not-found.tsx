import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background glows */}
      <div
        className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center max-w-lg">
        {/* 404 number */}
        <div
          className="text-8xl md:text-9xl font-black mb-4 select-none"
          style={{
            background: "linear-gradient(135deg, #a78bfa, #6366f1, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            opacity: 0.9,
          }}
          aria-hidden="true"
        >
          404
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
          Sayfa Bulunamadı
        </h1>
        <p className="text-slate-400 mb-10 leading-relaxed">
          Aradığın portföy veya sayfa mevcut değil ya da yayından kaldırılmış olabilir.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <button
              className="h-12 px-8 rounded-full font-semibold text-white text-sm flex items-center gap-2 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                boxShadow: "0 0 20px rgba(124,58,237,0.3)",
              }}
            >
              Ana Sayfaya Dön
            </button>
          </Link>
          <Link href="/giris">
            <button
              className="h-12 px-8 rounded-full font-medium text-slate-300 text-sm border border-white/12 bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              Portföy Oluştur
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
