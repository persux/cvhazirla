"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

interface PortfolioCardProps {
  portfolio: {
    id: string;
    title: string;
    theme: string;
    status: string;
    subdomain: string | null;
    updatedAt: Date;
    domains: { hostname: string; type: string; verified: boolean }[];
    _count: { analyticsEvents: number };
  };
}

const THEME_META: Record<string, { preview: string; label: string; textColor: string }> = {
  AURORA: { preview: "linear-gradient(135deg, #7c3aed 0%, #6366f1 50%, #06b6d4 100%)", label: "Aurora", textColor: "#a78bfa" },
  MINIMAL: { preview: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)", label: "Minimal", textColor: "#64748b" },
  GLASS: { preview: "linear-gradient(135deg, #1e3a5f 0%, #312e81 100%)", label: "Glass", textColor: "#93c5fd" },
  DARK: { preview: "linear-gradient(135deg, #111827 0%, #1f2937 100%)", label: "Dark", textColor: "#9ca3af" },
};

export function PortfolioCard({ portfolio }: PortfolioCardProps) {
  const [publishing, setPublishing] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPublished = portfolio.status === "PUBLISHED";
  const primaryDomain = portfolio.domains.find((d) => d.type === "SUBDOMAIN");
  const liveUrl = primaryDomain ? `https://${primaryDomain.hostname}` : null;
  const theme = THEME_META[portfolio.theme] ?? THEME_META.AURORA;

  const handleTogglePublish = async () => {
    setPublishing(true);
    try {
      await fetch(`/api/portfolio/${portfolio.id}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: isPublished ? "unpublish" : "publish" }),
      });
      window.location.reload();
    } finally {
      setPublishing(false);
    }
  };

  const handleCopy = async () => {
    if (!liveUrl) return;
    await navigator.clipboard.writeText(liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/8 hover:border-purple-500/20 transition-all duration-300 group relative"
      style={{ background: "rgba(255,255,255,0.04)" }}
    >
      {/* Theme preview strip */}
      <div className="h-14 relative overflow-hidden" style={{ background: theme.preview }}>
        {/* Fake UI dots */}
        <div className="absolute inset-0 flex items-center px-4 gap-2">
          <div className="h-3 rounded-full bg-white/20 w-16" />
          <div className="h-3 rounded-full bg-white/15 w-10" />
          <div className="ml-auto h-7 w-7 rounded-full bg-white/20" />
        </div>
        {/* Published indicator */}
        {isPublished && (
          <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold" style={{ background: "rgba(0,0,0,0.4)", color: "#34d399" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Canlı
          </div>
        )}
      </div>

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate">{portfolio.title}</h3>
            <p className="text-slate-500 text-xs mt-0.5">Güncellendi: {formatDate(portfolio.updatedAt)}</p>
          </div>
          <Badge variant={isPublished ? "success" : "default"}>
            {isPublished ? "Yayında" : "Taslak"}
          </Badge>
        </div>

        {/* Domain chip */}
        {primaryDomain && (
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl mb-3 transition-all hover:bg-white/8 text-left"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
            aria-label={`${liveUrl} adresini kopyala`}
          >
            <svg className="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
            <span className="text-xs text-slate-300 truncate flex-1">{primaryDomain.hostname}</span>
            <span className="text-xs shrink-0" style={{ color: copied ? "#34d399" : "#475569" }}>
              {copied ? "✓" : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              )}
            </span>
          </button>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            {portfolio._count.analyticsEvents.toLocaleString("tr-TR")} görüntülenme
          </span>
          <span className="flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: theme.textColor }}>
            {theme.label}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant={isPublished ? "secondary" : "primary"}
            size="sm"
            onClick={handleTogglePublish}
            loading={publishing}
            className="flex-1"
          >
            {isPublished ? "Yayından Kaldır" : "Yayınla"}
          </Button>
          <Link href={`/dashboard/portfolio?id=${portfolio.id}`}>
            <Button variant="ghost" size="sm" aria-label="Portföyü düzenle">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </Button>
          </Link>
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Canlı portföyü görüntüle">
              <Button variant="ghost" size="sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </Button>
            </a>
          )}
          {/* Share dropdown */}
          <div className="relative">
            <Button variant="ghost" size="sm" onClick={() => setShareOpen(!shareOpen)} aria-label="Paylaş">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
            </Button>
            {shareOpen && liveUrl && (
              <div className="absolute bottom-full right-0 mb-2 rounded-2xl p-2 shadow-2xl z-20 min-w-[180px]"
                style={{ background: "rgba(15,15,30,0.96)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}>
                {[
                  { icon: "🔗", label: "Linki Kopyala", action: handleCopy },
                  { icon: "💼", label: "LinkedIn", action: () => window.open(`https://linkedin.com/sharing/share-offsite/?url=${liveUrl}`, "_blank") },
                  { icon: "🐦", label: "X / Twitter", action: () => window.open(`https://twitter.com/intent/tweet?url=${liveUrl}`, "_blank") },
                ].map((item) => (
                  <button key={item.label} onClick={() => { item.action(); setShareOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/8 transition-all">
                    <span>{item.icon}</span>{item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close share */}
      {shareOpen && <div className="fixed inset-0 z-10" onClick={() => setShareOpen(false)} />}
    </div>
  );
}
