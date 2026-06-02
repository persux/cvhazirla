import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "cvhazırla Gizlilik Politikası ve KVKK Aydınlatma Metni",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a16] text-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/" className="text-purple-400 hover:text-purple-300 text-sm mb-8 inline-block">
          ← Ana sayfaya dön
        </Link>
        <h1 className="text-4xl font-bold mb-2">Gizlilik Politikası</h1>
        <p className="text-slate-400 mb-12">Son güncelleme: {new Date().toLocaleDateString("tr-TR")}</p>

        <div className="space-y-10 prose prose-invert max-w-none">
          <section aria-labelledby="privacy-collection">
            <h2 id="privacy-collection" className="text-xl font-semibold text-white mb-4">1. Toplanan Veriler</h2>
            <p className="text-slate-400 leading-relaxed">
              cvhazırla olarak, portföy web sitesi oluşturmanız için gerekli olan aşağıdaki kişisel verileri topluyoruz:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2 mt-3">
              <li>Ad, soyad, e-posta adresi (hesap oluşturma için)</li>
              <li>Profil fotoğrafı (isteğe bağlı, güvenli depolama)</li>
              <li>İş deneyimi, eğitim, beceri bilgileri (portföy içeriği)</li>
              <li>İletişim bilgileri (portföyünüzde gösterilmek üzere)</li>
              <li>IP adresi, tarayıcı bilgileri (güvenlik ve analitik amaçlı)</li>
            </ul>
          </section>

          <section aria-labelledby="privacy-use">
            <h2 id="privacy-use" className="text-xl font-semibold text-white mb-4">2. Verilerin Kullanımı</h2>
            <p className="text-slate-400 leading-relaxed">
              Verileriniz yalnızca portföy sitenizin oluşturulması, yayınlanması ve yönetimi için kullanılır.
              Verileriniz üçüncü taraflarla reklam amaçlı paylaşılmaz.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights" className="text-xl font-semibold text-white mb-4">3. Haklarınız (KVKK Madde 11)</h2>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>Verilerinize erişim ve kopyasını talep etme</li>
              <li>Hatalı verilerin düzeltilmesini isteme</li>
              <li>Verilerinizin silinmesini talep etme (hesap silme)</li>
              <li>Verilerin aktarıldığı üçüncü kişilerin bildirilmesini isteme</li>
            </ul>
            <p className="text-slate-400 mt-3">
              Haklarınızı kullanmak için: <a href="mailto:kvkk@cvhazirla.app" className="text-purple-400">kvkk@cvhazirla.app</a>
            </p>
          </section>

          <section aria-labelledby="privacy-retention">
            <h2 id="privacy-retention" className="text-xl font-semibold text-white mb-4">4. Veri Saklama</h2>
            <p className="text-slate-400 leading-relaxed">
              Hesabınız aktif olduğu sürece verileriniz saklanır. Hesabınızı sildiğinizde,
              tüm kişisel verileriniz 30 gün içinde kalıcı olarak silinir.
            </p>
          </section>

          <section aria-labelledby="privacy-security">
            <h2 id="privacy-security" className="text-xl font-semibold text-white mb-4">5. Güvenlik</h2>
            <p className="text-slate-400 leading-relaxed">
              Tüm veriler şifreli bağlantı (TLS/HTTPS) üzerinden iletilir. Fotoğraflar AES-256 ile şifrelenmiş
              depolama altyapısında tutulur. Oturum bilgileri httpOnly, secure ve sameSite=strict cookie ile korunur.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
