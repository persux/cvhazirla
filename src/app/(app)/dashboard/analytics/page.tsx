import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Analitik" };

function getLast30Days(): string[] {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return d.toISOString().split("T")[0];
  });
}

function shortDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
}

export default async function AnalyticsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/giris");

  const portfolios = await db.portfolio.findMany({
    where: { userId: session.user.id },
    include: {
      domains: { where: { type: "SUBDOMAIN" } },
      analyticsEvents: { orderBy: { createdAt: "desc" } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const allEvents = portfolios.flatMap((p) => p.analyticsEvents);
  const totalViews = allEvents.length;

  const days = getLast30Days();
  const chartData = days.map((day) => ({
    day,
    count: allEvents.filter((e) => e.createdAt.toISOString().startsWith(day)).length,
  }));
  const maxCount = Math.max(...chartData.map((d) => d.count), 1);

  const now = new Date();
  const last7 = allEvents.filter((e) => (now.getTime() - e.createdAt.getTime()) / 86400000 <= 7).length;
  const prev7 = allEvents.filter((e) => {
    const diff = (now.getTime() - e.createdAt.getTime()) / 86400000;
    return diff > 7 && diff <= 14;
  }).length;
  const trend = prev7 === 0 ? null : Math.round(((last7 - prev7) / prev7) * 100);

  const referrerMap: Record<string, number> = {};
  allEvents.forEach((e) => {
    let ref = "Direkt";
    if (e.referrer) {
      try { ref = new URL(e.referrer).hostname; } catch { ref = e.referrer.slice(0, 40); }
    }
    referrerMap[ref] = (referrerMap[ref] ?? 0) + 1;
  });
  const topReferrers = Object.entries(referrerMap).sort(([, a], [, b]) => b - a).slice(0, 6);

  const today = allEvents.filter((e) => e.createdAt.toISOString().startsWith(now.toISOString().split("T")[0])).length;

  // SVG path for chart
  const W = 600, H = 80;
  const points = chartData.map((d, i) => {
    const x = (i / (chartData.length - 1)) * W;
    const y = H - (d.count / maxCount) * (H - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  const areaPath = totalViews > 0
    ? `M 0,${H} L ${points.split(" ").map((p, i, arr) => i === 0 ? `0,${H} ${p}` : i === arr.length - 1 ? `${p} ${W},${H}` : p).join(" ")} Z`
    : "";

  return (
    <DashboardShell user={session.user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Analitik</h1>
          <p className="text-slate-400 mt-1 text-sm">Son 30 günün portföy ziyaret verileri</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Toplam Görüntülenme", value: totalViews.toLocaleString("tr-TR"), icon: "👁", color: "#a78bfa", trend: null },
            { label: "Son 7 Gün", value: last7.toLocaleString("tr-TR"), icon: "📅", color: "#67e8f9", trend },
            { label: "Bugün", value: today.toLocaleString("tr-TR"), icon: "🕐", color: "#34d399", trend: null },
            { label: "Portföy Sayısı", value: portfolios.length, icon: "📋", color: "#fb923c", trend: null },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-5 border border-white/8 transition-all hover:border-white/12" style={{ background: "rgba(255,255,255,0.04)" }}>
              <div className="text-xl mb-3" aria-hidden="true">{s.icon}</div>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</span>
                {s.trend !== null && s.trend !== undefined && (
                  <span className={`text-xs font-semibold mb-0.5 ${s.trend >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {s.trend >= 0 ? "+" : ""}{s.trend}%
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* SVG Chart */}
        <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <h2 className="text-white font-semibold">Son 30 Gün — Görüntülenme</h2>
            {totalViews > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Canlı veri
              </div>
            )}
          </div>

          {totalViews === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center gap-3">
              <div className="text-4xl">📊</div>
              <p className="text-slate-500 text-sm text-center max-w-xs">
                Henüz görüntülenme yok. Portföyünü yayınlayıp paylaştıktan sonra veriler burada görünecek.
              </p>
            </div>
          ) : (
            <>
              {/* Y axis + SVG chart */}
              <div className="relative h-24 mb-3" role="img" aria-label="Son 30 günlük görüntülenme grafiği">
                {/* Y grid lines */}
                {[0, 25, 50, 75, 100].map((pct) => (
                  <div key={pct} className="absolute left-0 right-0 h-px" style={{ top: `${100 - pct}%`, background: "rgba(255,255,255,0.04)" }} />
                ))}

                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {totalViews > 0 && (
                    <>
                      <path d={`M 0,${H} ${points.split(" ").map((p, i) => i === 0 ? `L ${p}` : `L ${p}`).join(" ")} L ${W},${H} Z`} fill="url(#chartGrad)" />
                      <polyline points={points} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#7c3aed" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </>
                  )}
                </svg>

                {/* Hover bars (decorative) */}
                <div className="absolute inset-0 flex items-end gap-px opacity-0 hover:opacity-100 transition-opacity">
                  {chartData.map((d) => (
                    <div key={d.day} className="flex-1 cursor-pointer group relative" title={`${shortDate(d.day)}: ${d.count}`}>
                      <div className="w-full rounded-t-sm" style={{ height: `${Math.max((d.count / maxCount) * 100, 4)}%`, background: "rgba(124,58,237,0.2)" }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* X axis labels */}
              <div className="flex justify-between text-xs text-slate-600">
                <span>{shortDate(days[0])}</span>
                <span>{shortDate(days[14])}</span>
                <span>Bugün</span>
              </div>
            </>
          )}
        </div>

        {/* Per portfolio + Referrers side by side */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Per portfolio */}
          {portfolios.length > 0 && (
            <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
              <h2 className="text-white font-semibold mb-5">Portföy Bazlı</h2>
              <div className="space-y-4">
                {portfolios.map((p) => {
                  const subdomain = p.domains[0]?.hostname;
                  const pct = totalViews > 0 ? (p.analyticsEvents.length / totalViews) * 100 : 0;
                  return (
                    <div key={p.id}>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-2 h-2 rounded-full shrink-0" style={{ background: p.status === "PUBLISHED" ? "#34d399" : "#475569" }} />
                          <span className="text-white font-medium truncate">{p.title}</span>
                          {subdomain && <span className="text-xs text-slate-600 font-mono hidden lg:block truncate">{subdomain}</span>}
                        </div>
                        <span className="text-slate-400 shrink-0 ml-2 text-xs">{p.analyticsEvents.length.toLocaleString("tr-TR")} görüntülenme</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Referrers */}
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
            <h2 className="text-white font-semibold mb-5">Trafik Kaynakları</h2>
            {topReferrers.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-slate-500 text-sm">
                <span className="text-3xl mb-2">🔍</span>
                Henüz trafik kaynağı verisi yok
              </div>
            ) : (
              <div className="space-y-3">
                {topReferrers.map(([ref, count]) => {
                  const pct = totalViews > 0 ? (count / totalViews) * 100 : 0;
                  return (
                    <div key={ref}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-slate-300 truncate">{ref}</span>
                        <span className="text-slate-500 shrink-0 ml-2 text-xs">{count} ziyaret · %{pct.toFixed(1)}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #6366f1, #06b6d4)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Empty state hint */}
        {totalViews === 0 && portfolios.some((p) => p.status === "PUBLISHED") && (
          <div className="rounded-2xl p-6 border border-white/8 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="text-3xl mb-3">📢</div>
            <h3 className="text-white font-semibold mb-2">Portföyünü Paylaş</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Portföyün yayında ama henüz ziyaretçi yok. LinkedIn bio'na, e-posta imzana veya sosyal medyaya bağlantını ekle!
            </p>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
