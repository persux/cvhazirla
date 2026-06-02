"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

const THEMES = [
  { id: "AURORA", name: "Aurora", desc: "Koyu mor/siyan gradient, glassmorphism", preview: "linear-gradient(135deg, #7c3aed, #06b6d4)", accent: "#a78bfa" },
  { id: "MINIMAL", name: "Minimal", desc: "Beyaz arka plan, tipografi odaklı", preview: "linear-gradient(135deg, #e5e7eb, #f9fafb)", accent: "#6366f1" },
  { id: "GLASS", name: "Glass", desc: "Koyu mavi, cam efekti paneller", preview: "linear-gradient(135deg, #1e3a5f, #312e81)", accent: "#93c5fd" },
] as const;

type PortfolioTheme = "AURORA" | "MINIMAL" | "GLASS" | "DARK";
type TabId = "genel" | "tema" | "icerik" | "domain" | "paylas";

interface Portfolio {
  id: string;
  title: string;
  theme: PortfolioTheme;
  status: string;
  subdomain: string | null;
  content: Record<string, unknown>;
  domains: { hostname: string; type: string; verified: boolean }[];
  updatedAt: Date;
}

export function PortfolioEditor({ portfolios, selectedId }: { portfolios: Portfolio[]; selectedId: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState(() => portfolios.find((p) => p.id === selectedId)!);
  const [saving, setSaving] = useState(false);
  const [publishPending, setPublishPending] = useState(false);
  const [tab, setTab] = useState<TabId>("genel");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [copied, setCopied] = useState(false);

  const liveUrl = selected.domains.find((d) => d.type === "SUBDOMAIN")?.hostname;
  const customDomains = selected.domains.filter((d) => d.type === "CUSTOM");
  const profile = selected.content?.profile as Record<string, unknown> | undefined;
  const aiContent = selected.content?.ai as Record<string, unknown> | undefined;
  const isPublished = selected.status === "PUBLISHED";

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(`https://${url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast("Bağlantı kopyalandı!");
  };

  const handleThemeChange = async (theme: PortfolioTheme) => {
    setSelected((prev) => ({ ...prev, theme }));
    setSaving(true);
    try {
      const res = await fetch(`/api/portfolio/${selected.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme }),
      });
      if (!res.ok) throw new Error();
      showToast("Tema güncellendi ✓");
      startTransition(() => router.refresh());
    } catch {
      showToast("Hata oluştu", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async () => {
    setPublishPending(true);
    try {
      const res = await fetch(`/api/portfolio/${selected.id}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: isPublished ? "unpublish" : "publish" }),
      });
      if (!res.ok) throw new Error();
      setSelected((prev) => ({ ...prev, status: isPublished ? "DRAFT" : "PUBLISHED" }));
      showToast(isPublished ? "Yayından kaldırıldı" : "Portföy yayında! 🎉");
      startTransition(() => router.refresh());
    } catch {
      showToast("Hata oluştu", "error");
    } finally {
      setPublishPending(false);
    }
  };

  const tabs: { id: TabId; label: string; icon: string }[] = [
    { id: "genel", label: "Genel", icon: "⚡" },
    { id: "tema", label: "Tema", icon: "🎨" },
    { id: "icerik", label: "İçerik", icon: "📝" },
    { id: "domain", label: "Domain", icon: "🌐" },
    { id: "paylas", label: "Paylaş", icon: "🔗" },
  ];

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl text-sm font-medium text-white shadow-2xl border transition-all duration-300 ${
            toast.type === "success"
              ? "bg-emerald-600/90 border-emerald-500/30"
              : "bg-red-600/90 border-red-500/30"
          }`}
          style={{ backdropFilter: "blur(12px)" }}
          role="status"
          aria-live="polite"
        >
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">Portföyüm</h1>
          <p className="text-slate-400 mt-1 text-sm">Son güncelleme: {formatDate(selected.updatedAt)}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isPublished ? "success" : "default"}>
            {isPublished ? "🟢 Yayında" : "⚪ Taslak"}
          </Badge>
          {liveUrl && isPublished && (
            <a href={`https://${liveUrl}`} target="_blank" rel="noopener noreferrer"
              className="h-9 px-3 rounded-xl text-xs text-slate-400 hover:text-white border border-white/10 hover:border-white/20 flex items-center gap-1.5 transition-all">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Görüntüle
            </a>
          )}
          <button
            onClick={handleTogglePublish}
            disabled={publishPending || isPending}
            className="h-9 px-4 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            style={{
              background: isPublished ? "rgba(239,68,68,0.15)" : "linear-gradient(135deg, #7c3aed, #6366f1)",
              border: isPublished ? "1px solid rgba(239,68,68,0.3)" : "none",
              boxShadow: isPublished ? "none" : "0 0 16px rgba(124,58,237,0.25)",
            }}
          >
            {publishPending ? "İşleniyor..." : isPublished ? "Yayından Kaldır" : "Yayınla"}
          </button>
        </div>
      </div>

      {/* Portfolio selector */}
      {portfolios.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {portfolios.map((p) => (
            <button key={p.id} onClick={() => setSelected(p)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: selected.id === p.id ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.04)",
                border: selected.id === p.id ? "1px solid rgba(124,58,237,0.4)" : "1px solid rgba(255,255,255,0.08)",
                color: selected.id === p.id ? "white" : "#94a3b8",
              }}
            >
              {p.title}
            </button>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-medium transition-all duration-150"
            style={{
              background: tab === t.id ? "rgba(124,58,237,0.2)" : "transparent",
              border: tab === t.id ? "1px solid rgba(124,58,237,0.3)" : "1px solid transparent",
              color: tab === t.id ? "white" : "#64748b",
            }}
          >
            <span className="hidden sm:inline">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Genel tab ── */}
      {tab === "genel" && (
        <div className="space-y-4">
          {/* Live URL card */}
          {liveUrl && (
            <div className="rounded-2xl px-5 py-4 flex items-center gap-3" style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)" }}>
              <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-500 mb-0.5">Canlı URL</p>
                <p className="text-sm text-white font-mono truncate">{liveUrl}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => copyUrl(liveUrl)} className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs transition-all hover:bg-white/8" style={{ color: copied ? "#34d399" : "#94a3b8" }}>
                  {copied ? "✓ Kopyalandı" : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      Kopyala
                    </>
                  )}
                </button>
                <a href={`https://${liveUrl}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs text-slate-400 hover:text-white transition-all hover:bg-white/8">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  Aç
                </a>
              </div>
            </div>
          )}

          {/* Content overview cards */}
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              İçerik Özeti
              <span className="text-xs font-normal text-slate-500">— AI tarafından oluşturuldu</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mb-5">
              {[
                { label: "Ad Soyad", value: (profile?.fullName as string) ?? "—", icon: "👤" },
                { label: "Unvan", value: (profile?.title as string) ?? "—", icon: "💼" },
                { label: "Deneyim", value: `${(profile?.experiences as unknown[])?.length ?? 0} kayıt`, icon: "📋" },
                { label: "Beceriler", value: `${(profile?.skills as unknown[])?.length ?? 0} beceri`, icon: "⚡" },
                { label: "Projeler", value: `${(profile?.projects as unknown[])?.length ?? 0} proje`, icon: "🚀" },
                { label: "AI Özet", value: aiContent?.about ? "✓ Hazır" : "Henüz yok", icon: "🤖" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-3 border border-white/6" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <p className="text-slate-500 text-xs mb-1 flex items-center gap-1.5"><span>{item.icon}</span>{item.label}</p>
                  <p className="text-white font-medium truncate text-sm">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-2 border-t border-white/6">
              <a href="/onboarding" className="flex items-center gap-1.5 text-sm text-purple-400 hover:text-purple-300 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                AI ile yeniden oluştur
              </a>
              <button onClick={() => setTab("icerik")} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                İçeriği düzenle
              </button>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Aktif Tema", value: selected.theme, icon: "🎨" },
              { label: "Domain", value: liveUrl ? liveUrl.split(".")[0] : "—", icon: "🌐" },
              { label: "Durum", value: isPublished ? "Yayında" : "Taslak", icon: isPublished ? "🟢" : "⚪" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-lg mb-1">{s.icon}</p>
                <p className="text-white font-semibold text-sm capitalize">{s.value.toLowerCase()}</p>
                <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Tema tab ── */}
      {tab === "tema" && (
        <div className="rounded-2xl p-6 border border-white/8 space-y-4" style={{ background: "rgba(255,255,255,0.04)" }}>
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Tema Seçimi</h2>
            {saving && <span className="text-xs text-slate-500 animate-pulse">Kaydediliyor...</span>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {THEMES.map((theme) => {
              const active = selected.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => handleThemeChange(theme.id as PortfolioTheme)}
                  disabled={saving}
                  className="relative rounded-2xl overflow-hidden border-2 transition-all duration-200 hover:scale-[1.02] text-left"
                  style={{ borderColor: active ? "rgba(124,58,237,0.7)" : "rgba(255,255,255,0.08)" }}
                  aria-pressed={active}
                >
                  <div className="h-20 relative" style={{ background: theme.preview }}>
                    {/* Mini UI mockup inside preview */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-10 rounded-lg opacity-30" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(4px)" }} />
                    </div>
                  </div>
                  <div className="p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-white text-sm font-semibold">{theme.name}</p>
                      {active && <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "rgba(124,58,237,0.8)" }}>✓</span>}
                    </div>
                    <p className="text-slate-500 text-xs leading-tight">{theme.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-600">Tema değişikliği anlık olarak uygulanır ve portföy sayfanı etkiler.</p>
        </div>
      )}

      {/* ── İçerik tab ── */}
      {tab === "icerik" && (
        <div className="space-y-4">
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
            <h2 className="text-white font-semibold mb-1">İçerik Yönetimi</h2>
            <p className="text-slate-500 text-sm mb-5">Portföy içeriğini değiştirmek için AI röportajını yeniden çalıştır ya da bilgilerini güncelle.</p>

            {/* Profile preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              {profile && (
                <>
                  <div className="rounded-xl p-4 border border-white/6" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider">Kişisel Bilgiler</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-slate-400">Ad Soyad</span><span className="text-white font-medium">{(profile.fullName as string) ?? "—"}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Unvan</span><span className="text-white font-medium truncate ml-4">{(profile.title as string) ?? "—"}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Konum</span><span className="text-white">{((profile.contact as Record<string, string>)?.location) ?? "—"}</span></div>
                    </div>
                  </div>
                  <div className="rounded-xl p-4 border border-white/6" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider">AI İçerik Durumu</p>
                    <div className="space-y-2 text-sm">
                      {["about", "hero", "experienceHighlights", "skillGroups", "metaTitle"].map((key) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-slate-400 capitalize">{key}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${aiContent?.[key] ? "text-emerald-400 bg-emerald-400/10" : "text-slate-600 bg-white/4"}`}>
                            {aiContent?.[key] ? "✓ Hazır" : "Eksik"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="/onboarding"
                className="flex-1 flex items-center justify-center gap-2 h-10 rounded-xl text-sm font-semibold text-white transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)", boxShadow: "0 0 16px rgba(124,58,237,0.25)" }}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                AI ile Yeniden Oluştur
              </a>
              <button
                onClick={() => showToast("İçerik editörü yakında!")}
                className="flex-1 flex items-center justify-center gap-2 h-10 rounded-xl text-sm font-medium text-slate-300 transition-all hover:bg-white/8"
                style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                Manuel Düzenle
              </button>
            </div>
          </div>

          {/* SEO preview */}
          {!!(aiContent?.metaTitle) && (
            <div className="rounded-2xl p-5 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
              <h3 className="text-white font-medium mb-3 flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                Google Önizlemesi
              </h3>
              <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-blue-400 text-sm font-medium truncate">{String(aiContent.metaTitle)}</p>
                {liveUrl && <p className="text-emerald-600 text-xs mt-0.5">https://{liveUrl}</p>}
                {!!(aiContent.metaDescription) && <p className="text-slate-400 text-xs mt-1 line-clamp-2">{String(aiContent.metaDescription)}</p>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Domain tab ── */}
      {tab === "domain" && (
        <div className="space-y-4">
          {/* Current subdomain */}
          {liveUrl && (
            <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Aktif Subdomain
              </h2>
              <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)" }}>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-mono text-sm truncate">https://{liveUrl}</p>
                  <p className="text-xs text-emerald-400 mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    SSL aktif · Ücretsiz
                  </p>
                </div>
                <button onClick={() => copyUrl(liveUrl)}
                  className="h-8 px-3 rounded-lg text-xs transition-all hover:bg-white/8"
                  style={{ color: copied ? "#34d399" : "#94a3b8" }}>
                  {copied ? "✓" : "Kopyala"}
                </button>
              </div>
            </div>
          )}

          {/* Custom domain */}
          <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Özel Domain</h2>
              <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: "rgba(124,58,237,0.15)", color: "#a78bfa", border: "1px solid rgba(124,58,237,0.25)" }}>Pro</span>
            </div>

            {customDomains.length > 0 ? (
              <div className="space-y-2 mb-4">
                {customDomains.map((d) => (
                  <div key={d.hostname} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="text-sm text-white font-mono">{d.hostname}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${d.verified ? "text-emerald-400 bg-emerald-400/10" : "text-yellow-400 bg-yellow-400/10"}`}>
                      {d.verified ? "✓ Doğrulandı" : "⚠ Bekliyor"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl p-5 text-center mb-4" style={{ background: "rgba(124,58,237,0.05)", border: "1px dashed rgba(124,58,237,0.2)" }}>
                <p className="text-slate-400 text-sm mb-1">Henüz özel domain bağlı değil</p>
                <p className="text-xs text-slate-600">Pro plana geçerek kendi domain'ini bağlayabilirsin</p>
              </div>
            )}

            <div className="text-sm text-slate-400 space-y-2 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <p className="font-medium text-slate-300">Nasıl Bağlanır?</p>
              <ol className="space-y-1.5 text-xs text-slate-500 list-decimal list-inside">
                <li>Domain sağlayıcında DNS paneline git</li>
                <li>CNAME kaydı ekle: <code className="text-cyan-400 bg-cyan-400/10 px-1 rounded">cname.cvhazirla.app</code></li>
                <li>Aşağıya domain adresini gir ve doğrula</li>
              </ol>
            </div>

            <button onClick={() => showToast("Özel domain Pro planda aktif!")}
              className="mt-4 w-full h-10 rounded-xl text-sm font-semibold text-white transition-all hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}>
              Pro'ya Geç — Domain Bağla
            </button>
          </div>
        </div>
      )}

      {/* ── Paylaş tab ── */}
      {tab === "paylas" && (
        <div className="space-y-4">
          {liveUrl && (
            <>
              {/* Share links */}
              <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
                <h2 className="text-white font-semibold mb-4">Portföyünü Paylaş</h2>
                <div className="space-y-2">
                  {[
                    { icon: "🔗", label: "Bağlantıyı Kopyala", color: "#a78bfa", action: () => copyUrl(liveUrl) },
                    { icon: "💼", label: "LinkedIn'de Paylaş", color: "#60a5fa", action: () => window.open(`https://linkedin.com/sharing/share-offsite/?url=https://${liveUrl}`, "_blank") },
                    { icon: "🐦", label: "X'te Paylaş", color: "#94a3b8", action: () => window.open(`https://twitter.com/intent/tweet?url=https://${liveUrl}&text=Portföyüme%20göz%20at!`, "_blank") },
                    { icon: "💬", label: "WhatsApp ile Paylaş", color: "#34d399", action: () => window.open(`https://wa.me/?text=https://${liveUrl}`, "_blank") },
                  ].map((item) => (
                    <button key={item.label} onClick={item.action}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all hover:scale-[1.01]"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: item.color }}>
                      <span className="text-lg">{item.icon}</span>
                      <span className="font-medium">{item.label}</span>
                      <svg className="w-4 h-4 ml-auto opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Embed code */}
              <div className="rounded-2xl p-6 border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
                <h3 className="text-white font-semibold mb-3 text-sm">Embed Kodu</h3>
                <div className="rounded-xl p-3 font-mono text-xs text-emerald-400" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  {`<iframe src="https://${liveUrl}" width="100%" height="600" />`}
                </div>
                <button onClick={() => { navigator.clipboard.writeText(`<iframe src="https://${liveUrl}" width="100%" height="600" />`); showToast("Embed kodu kopyalandı!"); }}
                  className="mt-3 h-9 px-4 rounded-xl text-xs text-slate-400 hover:text-white transition-all hover:bg-white/8"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                  Kopyala
                </button>
              </div>

              {/* QR placeholder */}
              <div className="rounded-2xl p-6 border border-white/8 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                <h3 className="text-white font-semibold mb-3 text-sm">QR Kod</h3>
                <div className="w-32 h-32 mx-auto rounded-2xl flex items-center justify-center mb-3" style={{ background: "rgba(124,58,237,0.1)", border: "2px dashed rgba(124,58,237,0.25)" }}>
                  <svg className="w-12 h-12 text-purple-400/40" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h6v6H3zm2 2v2h2V5zm8-2h6v6h-6zm2 2v2h2V5zM3 13h6v6H3zm2 2v2h2v-2zm13-2h1v1h-1zm-2 0h1v1h-1zm1 2h1v1h-1zm-2 2h1v1h-1zm2 0h1v1h-1zm0 2h1v1h-1zm-2-2h1v1h-1zm0 2h1v1h-1z" /></svg>
                </div>
                <p className="text-xs text-slate-500">QR kod indirme yakında geliyor</p>
              </div>
            </>
          )}
          {!liveUrl && (
            <div className="rounded-2xl p-8 text-center border border-white/8" style={{ background: "rgba(255,255,255,0.04)" }}>
              <div className="text-4xl mb-3">🔒</div>
              <p className="text-white font-medium mb-1">Portföy yayınlanmamış</p>
              <p className="text-slate-400 text-sm mb-4">Paylaşmak için önce portföyünü yayınla.</p>
              <button onClick={handleTogglePublish} disabled={publishPending}
                className="h-10 px-6 rounded-xl text-sm font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}>
                Şimdi Yayınla
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
