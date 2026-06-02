interface StatsRowProps {
  portfolioCount: number;
  publishedCount: number;
  totalViews: number;
  weeklyViews?: number;
}

export function StatsRow({ portfolioCount, publishedCount, totalViews, weeklyViews = 0 }: StatsRowProps) {
  const publishRate = portfolioCount > 0 ? Math.round((publishedCount / portfolioCount) * 100) : 0;

  const stats = [
    {
      label: "Toplam Portföy",
      value: portfolioCount,
      sub: publishedCount > 0 ? `${publishedCount} yayında` : "Henüz yayınlanmadı",
      subColor: publishedCount > 0 ? "#34d399" : "#64748b",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      gradient: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(99,102,241,0.1))",
      border: "rgba(124,58,237,0.2)",
      iconColor: "#a78bfa",
      bar: publishRate,
      barColor: "linear-gradient(90deg, #7c3aed, #6366f1)",
    },
    {
      label: "Yayında",
      value: publishedCount,
      sub: publishedCount > 0 ? "Aktif portföy" : "Yayınlamak için tıkla",
      subColor: publishedCount > 0 ? "#34d399" : "#64748b",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      gradient: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(6,182,212,0.08))",
      border: "rgba(16,185,129,0.2)",
      iconColor: "#34d399",
      bar: publishRate,
      barColor: "linear-gradient(90deg, #10b981, #06b6d4)",
    },
    {
      label: "Toplam Görüntülenme",
      value: totalViews.toLocaleString("tr-TR"),
      sub: weeklyViews > 0 ? `+${weeklyViews} bu hafta` : "Henüz görüntülenme yok",
      subColor: weeklyViews > 0 ? "#34d399" : "#64748b",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      gradient: "linear-gradient(135deg, rgba(6,182,212,0.12), rgba(59,130,246,0.08))",
      border: "rgba(6,182,212,0.2)",
      iconColor: "#67e8f9",
      bar: Math.min(totalViews / 100, 100),
      barColor: "linear-gradient(90deg, #06b6d4, #3b82f6)",
    },
  ] as const;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="region" aria-label="İstatistikler">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl p-5 border relative overflow-hidden transition-all duration-200 hover:scale-[1.01]"
          style={{ background: stat.gradient, borderColor: stat.border }}
        >
          {/* Icon */}
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(255,255,255,0.06)", color: stat.iconColor }}>
              {stat.icon}
            </div>
          </div>

          {/* Value */}
          <div className="text-3xl font-black text-white mb-1 tabular-nums">{stat.value}</div>
          <div className="text-xs font-medium mb-3" style={{ color: stat.subColor }}>{stat.sub}</div>

          {/* Label */}
          <p className="text-xs text-slate-500 mb-3">{stat.label}</p>

          {/* Bar */}
          <div className="h-1 rounded-full bg-white/5">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max(stat.bar, 4)}%`, background: stat.barColor }} />
          </div>
        </div>
      ))}
    </div>
  );
}
