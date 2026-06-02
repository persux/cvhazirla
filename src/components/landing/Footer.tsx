import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/5" role="contentinfo">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">CV</span>
              </div>
              <span className="font-semibold text-white">
                cv<span className="gradient-text">hazırla</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Yapay zeka ile dakikalar içinde profesyonel portföy sitesi oluşturun.
            </p>
          </div>

          {/* Ürün */}
          <div>
            <h3 className="text-white font-medium mb-4 text-sm">Ürün</h3>
            <ul className="space-y-2.5">
              {[
                { href: "#nasil-calisir", label: "Nasıl Çalışır?" },
                { href: "#ornekler", label: "Örnekler" },
                { href: "#fiyatlandirma", label: "Fiyatlandırma" },
                { href: "#sss", label: "SSS" },
                { href: "/giris", label: "Giriş Yap" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Yasal */}
          <div>
            <h3 className="text-white font-medium mb-4 text-sm">Yasal</h3>
            <ul className="space-y-2.5">
              {[
                { href: "/gizlilik", label: "Gizlilik Politikası" },
                { href: "/kullanim-kosullari", label: "Kullanım Koşulları" },
                { href: "/cerez-politikasi", label: "Çerez Politikası" },
                { href: "/kvkk", label: "KVKK Aydınlatma" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-white font-medium mb-4 text-sm">İletişim</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:destek@cvhazirla.app"
                  className="text-slate-400 text-sm hover:text-white transition-colors"
                >
                  destek@cvhazirla.app
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} cvhazırla. Tüm hakları saklıdır.
          </p>
          <p className="text-slate-600 text-xs">
            Türkiye&apos;de 🇹🇷 ile yapıldı
          </p>
        </div>
      </div>
    </footer>
  );
}
