import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatsRow } from "@/components/dashboard/StatsRow";
import { PortfolioCard } from "@/components/dashboard/PortfolioCard";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/giris");

  const [profile, portfolios, analyticsCount, weeklyCount] = await Promise.all([
    db.profile.findUnique({ where: { userId: session.user.id } }),
    db.portfolio.findMany({
      where: { userId: session.user.id },
      include: { domains: true, _count: { select: { analyticsEvents: true } } },
      orderBy: { updatedAt: "desc" },
    }),
    db.analyticsEvent.count({ where: { portfolio: { userId: session.user.id } } }),
    db.analyticsEvent.count({
      where: {
        portfolio: { userId: session.user.id },
        createdAt: { gte: new Date(Date.now() - 7 * 86400000) },
      },
    }),
  ]);

  if (!profile?.completed && portfolios.length === 0) redirect("/onboarding");

  const publishedCount = portfolios.filter((p) => p.status === "PUBLISHED").length;
  const firstName = session.user.name?.split(" ")[0] ?? "Kullanıcı";

  // Onboarding checklist
  const checks = [
    { label: "Portföy oluşturuldu", done: portfolios.length > 0 },
    { label: "Portföy yayınlandı", done: publishedCount > 0 },
    { label: "Profil fotoğrafı eklendi", done: !!(profile?.data as Record<string, unknown>)?.photoKey },
    { label: "En az 1 proje eklendi", done: ((profile?.data as Record<string, unknown>)?.projects as unknown[])?.length > 0 },
  ];
  const checksDone = checks.filter((c) => c.done).length;
  const allDone = checksDone === checks.length;

  return (
    <DashboardShell user={session.user}>
      <div className="space-y-8">

        {/* Welcome header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Merhaba, {firstName} 👋
            </h1>
            <p className="text-slate-400 mt-1">Portföylerini yönet, yayınla, paylaş.</p>
          </div>
          <Link href="/onboarding">
            <button
              className="h-10 px-5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)", boxShadow: "0 0 16px rgba(124,58,237,0.25)" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Yeni Portföy
            </button>
          </Link>
        </div>

        {/* Stats */}
        <StatsRow
          portfolioCount={portfolios.length}
          publishedCount={publishedCount}
          totalViews={analyticsCount}
          weeklyViews={weeklyCount}
        />

        {/* Quick actions */}
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Hızlı Aksiyonlar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/onboarding", icon: "✨", label: "Yeni Portföy", desc: "AI ile oluştur", color: "#7c3aed" },
              { href: "/dashboard/portfolio", icon: "🎨", label: "Temayı Değiştir", desc: "Görünümü özelleştir", color: "#06b6d4" },
              { href: "/dashboard/analytics", icon: "📊", label: "Analitik", desc: "Ziyaret verilerini gör", color: "#10b981" },
              { href: "/dashboard/settings", icon: "⚙️", label: "Ayarlar", desc: "Hesabını yönet", color: "#f59e0b" },
            ].map((a) => (
              <Link key={a.href} href={a.href}>
                <div
                  className="rounded-2xl p-4 border border-white/8 hover:border-white/15 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <div className="text-2xl mb-2 transition-transform group-hover:scale-110 duration-200" aria-hidden="true">{a.icon}</div>
                  <p className="text-white text-sm font-medium">{a.label}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{a.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Onboarding checklist (hidden when all done) */}
        {!allDone && (
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-white font-semibold">Başlangıç Rehberi</h2>
                <p className="text-slate-400 text-sm mt-0.5">{checksDone}/{checks.length} tamamlandı</p>
              </div>
              <div className="text-2xl font-bold" style={{ background: "linear-gradient(135deg, #a78bfa, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                %{Math.round((checksDone / checks.length) * 100)}
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 mb-5">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(checksDone / checks.length) * 100}%`, background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }} />
            </div>
            <div className="space-y-2">
              {checks.map((c) => (
                <div key={c.label} className="flex items-center gap-3 text-sm">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${c.done ? "bg-emerald-500/20 text-emerald-400" : "bg-white/6 text-slate-600"}`}>
                    {c.done ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    ) : (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
                    )}
                  </div>
                  <span className={c.done ? "text-slate-400 line-through" : "text-slate-300"}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Portfolios */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Portföylerim</h2>
            {portfolios.length > 0 && (
              <Link href="/dashboard/portfolio" className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
                Tümünü Yönet →
              </Link>
            )}
          </div>

          {portfolios.length === 0 ? (
            <div className="glass-card p-14 text-center">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.15)" }} aria-hidden="true">🚀</div>
              <h2 className="text-xl font-semibold text-white mb-2">Henüz portföyün yok</h2>
              <p className="text-slate-400 mb-6 max-w-sm mx-auto">Yapay zeka ile dakikalar içinde ilk portföyünü oluştur. Ücretsiz, kolay, hızlı.</p>
              <Link href="/onboarding">
                <button className="h-11 px-8 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.02]" style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}>
                  Portföy Oluştur
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {portfolios.map((p) => (
                <PortfolioCard key={p.id} portfolio={p} />
              ))}
            </div>
          )}
        </div>

        {/* Tips section */}
        {publishedCount > 0 && (
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span>💡</span> İpuçları
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: "📊", title: "Analitiği takip et", desc: "Portföyünü kim, nereden görüntülüyor? Analitik sayfasından takip et." },
                { icon: "🔗", title: "LinkedIn'e ekle", desc: "Profil URL'ini LinkedIn'deki Website bölümüne ekleyerek görünürlüğü artır." },
                { icon: "🎨", title: "Tema dene", desc: "3 farklı tema arasından geçiş yap ve en çok hangisinin tıklandığını test et." },
                { icon: "🌐", title: "Kendi domainini bağla", desc: "adsoyad.com gibi bir domain bağlamak için Pro plana geç." },
              ].map((tip) => (
                <div key={tip.title} className="flex gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <span className="text-lg shrink-0">{tip.icon}</span>
                  <div>
                    <p className="text-white text-sm font-medium">{tip.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
