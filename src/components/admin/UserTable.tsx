"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string;
  status: string;
  createdAt: Date;
  _count: { portfolios: number };
}

interface UserTableProps {
  users: User[];
  total: number;
  page: number;
  pageSize: number;
  query: string;
}

export function UserTable({ users, total, page, pageSize, query }: UserTableProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(query);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    userId: string;
    action: "suspend" | "delete";
  } | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    router.push(`/admin/users?${params.toString()}`);
  };

  const handleAction = async (userId: string, action: "suspend" | "unsuspend" | "delete") => {
    if (action === "suspend" || action === "delete") {
      setConfirmModal({ userId, action });
      return;
    }
    await executeAction(userId, action);
  };

  const executeAction = async (userId: string, action: string) => {
    setActionLoading(userId);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) router.refresh();
    } finally {
      setActionLoading(null);
      setConfirmModal(null);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="space-y-4">
      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Ad veya e-posta ara..."
          className="flex-1 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/60"
          aria-label="Kullanıcı ara"
        />
        <Button type="submit" variant="secondary" size="md">Ara</Button>
      </form>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" role="table" aria-label="Kullanıcı listesi">
            <thead>
              <tr className="border-b border-white/5 text-left">
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">Kullanıcı</th>
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">Rol</th>
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">Durum</th>
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">Portföy</th>
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">Kayıt</th>
                <th className="px-6 py-3 text-xs text-slate-400 font-medium">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white text-sm font-medium">{user.name ?? "—"}</p>
                      <p className="text-slate-500 text-xs">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === "ADMIN" ? "warning" : "default"}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        user.status === "ACTIVE"
                          ? "success"
                          : user.status === "SUSPENDED"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {user.status === "ACTIVE" ? "Aktif" : user.status === "SUSPENDED" ? "Askıya Alındı" : "Silinmiş"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{user._count.portfolios}</td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {user.status === "ACTIVE" ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleAction(user.id, "suspend")}
                          loading={actionLoading === user.id}
                        >
                          Askıya Al
                        </Button>
                      ) : user.status === "SUSPENDED" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAction(user.id, "unsuspend")}
                          loading={actionLoading === user.id}
                        >
                          Aktifleştir
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <p className="text-center text-slate-500 py-12">Kullanıcı bulunamadı</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm" role="navigation" aria-label="Sayfalama">
          <span className="text-slate-500">
            {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} / {total}
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => router.push(`/admin/users?page=${page - 1}`)}
              disabled={page <= 1}
            >
              Önceki
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => router.push(`/admin/users?page=${page + 1}`)}
              disabled={page >= totalPages}
            >
              Sonraki
            </Button>
          </div>
        </div>
      )}

      {/* Confirm modal */}
      {confirmModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div className="glass-card p-8 max-w-sm w-full mx-6">
            <h3 id="confirm-title" className="text-white font-semibold text-lg mb-3">
              {confirmModal.action === "suspend" ? "Kullanıcıyı askıya al?" : "Kullanıcıyı sil?"}
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              {confirmModal.action === "suspend"
                ? "Kullanıcı giriş yapamayacak. Bu işlem geri alınabilir."
                : "Bu işlem kalıcıdır ve geri alınamaz."}
            </p>
            <div className="flex gap-3">
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => executeAction(confirmModal.userId, confirmModal.action)}
                loading={actionLoading === confirmModal.userId}
              >
                {confirmModal.action === "suspend" ? "Askıya Al" : "Sil"}
              </Button>
              <Button variant="ghost" onClick={() => setConfirmModal(null)}>
                İptal
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
