import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Portföyler" };

export default async function AdminPortfoliosPage() {
  const portfolios = await db.portfolio.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: {
      user: { select: { name: true, email: true } },
      domains: true,
      _count: { select: { analyticsEvents: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Portföyler</h1>
        <p className="text-slate-400 mt-1">{portfolios.length} portföy</p>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full" role="table" aria-label="Portföy listesi">
          <thead>
            <tr className="border-b border-white/5 text-left">
              <th className="px-5 py-3 text-xs text-slate-400 font-medium">Portföy</th>
              <th className="px-5 py-3 text-xs text-slate-400 font-medium">Kullanıcı</th>
              <th className="px-5 py-3 text-xs text-slate-400 font-medium">Durum</th>
              <th className="px-5 py-3 text-xs text-slate-400 font-medium">Görüntülenme</th>
              <th className="px-5 py-3 text-xs text-slate-400 font-medium">Tarih</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {portfolios.map((p) => (
              <tr key={p.id} className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-3">
                  <p className="text-white text-sm font-medium">{p.title}</p>
                  {p.domains[0] && (
                    <p className="text-slate-500 text-xs">{p.domains[0].hostname}</p>
                  )}
                </td>
                <td className="px-5 py-3 text-slate-400 text-sm">
                  {p.user.name ?? p.user.email}
                </td>
                <td className="px-5 py-3">
                  <Badge
                    variant={
                      p.status === "PUBLISHED"
                        ? "success"
                        : p.status === "DRAFT"
                        ? "default"
                        : "warning"
                    }
                  >
                    {p.status === "PUBLISHED" ? "Yayında" : p.status === "DRAFT" ? "Taslak" : "Kaldırıldı"}
                  </Badge>
                </td>
                <td className="px-5 py-3 text-slate-300 text-sm">
                  {p._count.analyticsEvents.toLocaleString("tr-TR")}
                </td>
                <td className="px-5 py-3 text-slate-500 text-xs">
                  {formatDate(p.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
