import { db } from "@/lib/db";
import { AdminMetricCard } from "@/components/admin/AdminMetricCard";
import { formatNumber } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Dashboard" };

export default async function AdminDashboard() {
  const [
    totalUsers,
    totalPortfolios,
    publishedPortfolios,
    totalViews,
    totalAiCost,
    recentAuditLogs,
  ] = await Promise.all([
    db.user.count({ where: { status: "ACTIVE" } }),
    db.portfolio.count(),
    db.portfolio.count({ where: { status: "PUBLISHED" } }),
    db.analyticsEvent.count({ where: { type: "PAGE_VIEW" } }),
    db.aiUsage.aggregate({ _sum: { costUsd: true } }),
    db.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  const publishRate = totalPortfolios > 0
    ? Math.round((publishedPortfolios / totalPortfolios) * 100)
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Paneli</h1>
        <p className="text-slate-400 mt-1">cvhazırla platform metrikleri</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <AdminMetricCard label="Toplam Kullanıcı" value={formatNumber(totalUsers)} icon="👥" />
        <AdminMetricCard label="Toplam Portföy" value={formatNumber(totalPortfolios)} icon="📋" />
        <AdminMetricCard label="Yayın Oranı" value={`%${publishRate}`} icon="🌐" />
        <AdminMetricCard label="Toplam Görüntülenme" value={formatNumber(totalViews)} icon="👁" />
        <AdminMetricCard
          label="AI Maliyeti"
          value={`$${(totalAiCost._sum.costUsd ?? 0).toFixed(2)}`}
          icon="🤖"
        />
      </div>

      {/* Recent audit log */}
      <div className="glass-card">
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="text-white font-semibold">Son Aktiviteler</h2>
        </div>
        <div className="divide-y divide-white/5">
          {recentAuditLogs.map((log) => (
            <div key={log.id} className="px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-mono">
                  {log.action}
                </span>
                <span className="text-slate-400 text-sm">
                  {log.user?.name ?? log.user?.email ?? "Sistem"}
                </span>
              </div>
              <span className="text-slate-600 text-xs">
                {new Date(log.createdAt).toLocaleString("tr-TR")}
              </span>
            </div>
          ))}
          {recentAuditLogs.length === 0 && (
            <p className="px-6 py-8 text-slate-500 text-sm text-center">Henüz aktivite yok</p>
          )}
        </div>
      </div>
    </div>
  );
}
