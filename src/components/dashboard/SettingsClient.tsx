"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { formatDate } from "@/lib/utils";

interface SettingsUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  createdAt: Date;
  portfolioCount: number;
  aiUsageCount: number;
  totalTokens: number;
}

export function SettingsClient({ user }: { user: SettingsUser }) {
  const [name, setName] = useState(user.name);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveName = async () => {
    if (!name.trim() || name.trim() === user.name) return;
    setSaving(true);
    try {
      const res = await fetch("/api/user/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error();
      showToast("İsim güncellendi");
    } catch {
      showToast("Hata oluştu", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleExportData = async () => {
    try {
      const res = await fetch("/api/user/me");
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cvhazirla-verilerim-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      showToast("Dışa aktarma başarısız", "error");
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/user/me", { method: "DELETE" });
      if (!res.ok) throw new Error();
      await signOut({ callbackUrl: "/" });
    } catch {
      showToast("Silme başarısız", "error");
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-medium text-white shadow-xl ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          }`}
          role="status"
          aria-live="polite"
        >
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-white">Hesap Ayarları</h1>
        <p className="text-slate-400 mt-1 text-sm">Hesap bilgilerini yönet, verilerini indir veya hesabını sil</p>
      </div>

      {/* Profile card */}
      <div
        className="rounded-2xl p-6 border border-white/8 flex items-start gap-5"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl shrink-0"
          style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-lg">{user.name || "—"}</p>
          <p className="text-slate-400 text-sm">{user.email}</p>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
            <span>Katılım: {formatDate(user.createdAt)}</span>
            <span>·</span>
            <span>{user.portfolioCount} portföy</span>
            <span>·</span>
            <span className="capitalize">{user.role.toLowerCase()} plan</span>
          </div>
        </div>
      </div>

      {/* Edit name */}
      <div
        className="rounded-2xl p-6 border border-white/8"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <h2 className="text-white font-semibold mb-4">Profil Bilgileri</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5" htmlFor="name-input">
              Ad Soyad
            </label>
            <input
              id="name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-4 rounded-xl text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/50"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">E-posta</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full h-10 px-4 rounded-xl text-slate-500 text-sm cursor-not-allowed"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            />
            <p className="text-xs text-slate-600 mt-1">E-posta değiştirilemez</p>
          </div>
          <button
            onClick={handleSaveName}
            disabled={saving || !name.trim() || name.trim() === user.name}
            className="h-10 px-6 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </button>
        </div>
      </div>

      {/* AI Usage */}
      <div
        className="rounded-2xl p-6 border border-white/8"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <h2 className="text-white font-semibold mb-4">AI Kullanım İstatistikleri</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "AI Çağrısı", value: user.aiUsageCount },
            { label: "Toplam Token", value: user.totalTokens.toLocaleString("tr-TR") },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-4 border border-white/6"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* KVKK / Data export */}
      <div
        className="rounded-2xl p-6 border border-white/8"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <h2 className="text-white font-semibold mb-1">Veri Hakları (KVKK)</h2>
        <p className="text-slate-400 text-sm mb-5">
          Kişisel verilerinizi JSON olarak indirebilir veya hesabınızı tamamen silebilirsiniz.
        </p>
        <button
          onClick={handleExportData}
          className="h-10 px-5 rounded-xl text-sm font-medium text-slate-300 border border-white/10 hover:bg-white/8 hover:text-white transition-all duration-200"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          Verilerimi İndir (JSON)
        </button>
      </div>

      {/* Danger zone */}
      <div className="rounded-2xl p-6 border border-red-500/15" style={{ background: "rgba(239,68,68,0.05)" }}>
        <h2 className="text-red-400 font-semibold mb-1">Tehlikeli Bölge</h2>
        <p className="text-slate-400 text-sm mb-5">
          Hesabınızı sildiğinizde tüm portföyler, veriler ve içerikler kalıcı olarak silinir. Bu işlem geri alınamaz.
        </p>

        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="h-10 px-5 rounded-xl text-sm font-medium text-red-400 border border-red-500/25 hover:bg-red-500/10 transition-all duration-200"
          >
            Hesabımı Sil
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-red-300">Emin misin? Bu işlem geri alınamaz.</p>
            <div className="flex gap-3">
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="h-10 px-5 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors disabled:opacity-50"
              >
                {deleting ? "Siliniyor..." : "Evet, Hesabımı Sil"}
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="h-10 px-5 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                İptal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
