import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PortfolioEditor } from "@/components/dashboard/PortfolioEditor";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Portföyüm" };

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/giris");

  const { id } = await searchParams;

  const portfolios = await db.portfolio.findMany({
    where: { userId: session.user.id },
    include: { domains: true },
    orderBy: { updatedAt: "desc" },
  });

  if (portfolios.length === 0) redirect("/onboarding");

  const selected = id
    ? portfolios.find((p) => p.id === id) ?? portfolios[0]
    : portfolios[0];

  return (
    <DashboardShell user={session.user}>
      <PortfolioEditor
        portfolios={portfolios.map((p) => ({
          id: p.id,
          title: p.title,
          theme: p.theme,
          status: p.status,
          subdomain: p.subdomain,
          content: p.content as Record<string, unknown>,
          domains: p.domains,
          updatedAt: p.updatedAt,
        }))}
        selectedId={selected.id}
      />
    </DashboardShell>
  );
}
