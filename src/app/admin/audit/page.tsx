import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Audit Log" };

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function AuditLogPage({ searchParams }: PageProps) {
  const { page } = await searchParams;
  const currentPage = parseInt(page ?? "1");
  const pageSize = 50;

  const [logs, total] = await Promise.all([
    db.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      include: { user: { select: { name: true, email: true } } },
    }),
    db.auditLog.count(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Audit Log</h1>
        <p className="text-slate-400 mt-1">{total} toplam kayıt</p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" role="table" aria-label="Audit log tablosu">
            <thead>
              <tr className="border-b border-white/5 text-left">
                <th className="px-5 py-3 text-xs text-slate-400 font-medium">Aksiyon</th>
                <th className="px-5 py-3 text-xs text-slate-400 font-medium">Kullanıcı</th>
                <th className="px-5 py-3 text-xs text-slate-400 font-medium">Entity</th>
                <th className="px-5 py-3 text-xs text-slate-400 font-medium">Tarih</th>
                <th className="px-5 py-3 text-xs text-slate-400 font-medium">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-5 py-3">
                    <span className="text-xs px-2 py-0.5 rounded font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-400 text-sm">
                    {log.user?.name ?? log.user?.email ?? "Sistem"}
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-xs">
                    {log.entity} {log.entityId ? `#${log.entityId.slice(0, 8)}` : ""}
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-xs">
                    {new Date(log.createdAt).toLocaleString("tr-TR")}
                  </td>
                  <td className="px-5 py-3 text-slate-600 text-xs font-mono">
                    {log.ip ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
