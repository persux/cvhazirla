"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  children: React.ReactNode;
  user: { name?: string | null; email?: string | null };
}

const navItems = [
  { href: "/admin", label: "Genel Bakış", icon: "📊" },
  { href: "/admin/users", label: "Kullanıcılar", icon: "👥" },
  { href: "/admin/portfolios", label: "Portföyler", icon: "📋" },
  { href: "/admin/audit", label: "Audit Log", icon: "🔍" },
];

export function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className="w-60 shrink-0 border-r border-white/5 bg-[#080810]/90 backdrop-blur-xl flex flex-col"
        aria-label="Admin navigasyon"
      >
        <div className="px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="font-semibold text-white text-sm">
              Admin <span className="text-red-400">Panel</span>
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1" aria-label="Admin menüsü">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150",
                  active
                    ? "bg-red-500/15 text-white"
                    : "text-slate-400 hover:text-white hover:bg-white/5",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white text-xs font-bold shrink-0" aria-hidden="true">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user.name}</p>
              <p className="text-red-400 text-xs">Admin</p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="Admin oturumunu kapat"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
          <div className="mt-3 px-3">
            <Link href="/dashboard" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              ← Kullanıcı Paneline Dön
            </Link>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto" role="main">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
