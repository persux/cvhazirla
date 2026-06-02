import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SettingsClient } from "@/components/dashboard/SettingsClient";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ayarlar" };

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/giris");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      createdAt: true,
      _count: { select: { portfolios: true, aiUsage: true } },
    },
  });
  if (!user) redirect("/giris");

  const aiTokens = await db.aiUsage.aggregate({
    where: { userId: session.user.id },
    _sum: { totalTokens: true, costUsd: true },
  });

  return (
    <DashboardShell user={session.user}>
      <SettingsClient
        user={{
          id: user.id,
          name: user.name ?? "",
          email: user.email ?? "",
          image: user.image ?? null,
          role: user.role,
          createdAt: user.createdAt,
          portfolioCount: user._count.portfolios,
          aiUsageCount: user._count.aiUsage,
          totalTokens: aiTokens._sum.totalTokens ?? 0,
        }}
      />
    </DashboardShell>
  );
}
