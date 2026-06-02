import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a16] text-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/" className="text-purple-400 hover:text-purple-300 text-sm mb-8 inline-block">
          ← Ana sayfaya dön
        </Link>
        <h1 className="text-4xl font-bold mb-2">Kullanım Koşulları</h1>
        <p className="text-slate-400 mb-12">Son güncelleme: {new Date().toLocaleDateString("tr-TR")}</p>

        <div className="space-y-10">
          <section aria-labelledby="terms-service">
            <h2 id="terms-service" className="text-xl font-semibold text-white mb-4">1. Hizmet</h2>
            <p className="text-slate-400 leading-relaxed">
              cvhazırla, yapay zeka destekli portföy web sitesi oluşturma hizmeti sunar.
              Hizmeti kullanarak bu koşulları kabul etmiş sayılırsınız.
            </p>
          </section>

          <section aria-labelledby="terms-account">
            <h2 id="terms-account" className="text-xl font-semibold text-white mb-4">2. Hesap</h2>
            <p className="text-slate-400 leading-relaxed">
              Hesabınızın güvenliğinden siz sorumlusunuz. Hesabınızla gerçekleştirilen tüm işlemler
              size aittir. Şüpheli aktivite tespit ettiğinizde bizi derhal bilgilendirin.
            </p>
          </section>

          <section aria-labelledby="terms-content">
            <h2 id="terms-content" className="text-xl font-semibold text-white mb-4">3. İçerik</h2>
            <p className="text-slate-400 leading-relaxed">
              Yüklediğiniz içerik ve bilgilerin doğruluğundan siz sorumlusunuz. Yasadışı, yanıltıcı
              veya başkalarının haklarını ihlal eden içerik yükleyemezsiniz.
            </p>
          </section>

          <section aria-labelledby="terms-usage">
            <h2 id="terms-usage" className="text-xl font-semibold text-white mb-4">4. Kabul Edilemez Kullanım</h2>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Sahte kimlik veya başkalarının bilgilerini kullanmak</li>
              <li>Sistemi aşırı yüklemek veya saldırı amaçlı kullanmak</li>
              <li>Spam veya kötü amaçlı içerik dağıtmak</li>
              <li>Fikri mülkiyet haklarını ihlal etmek</li>
            </ul>
          </section>

          <section aria-labelledby="terms-termination">
            <h2 id="terms-termination" className="text-xl font-semibold text-white mb-4">5. Hesap Feshi</h2>
            <p className="text-slate-400 leading-relaxed">
              Koşulları ihlal eden hesapları uyarısız askıya alma veya silme hakkını saklı tutarız.
              Hesabınızı istediğiniz zaman silebilirsiniz.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
