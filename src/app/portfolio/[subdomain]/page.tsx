import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { AuroraTheme } from "@/components/portfolio/themes/AuroraTheme";
import { MinimalTheme } from "@/components/portfolio/themes/MinimalTheme";
import { GlassTheme } from "@/components/portfolio/themes/GlassTheme";
import type { Metadata } from "next";
import type { ProfileData } from "@/lib/validators/profile";

interface PageProps {
  params: Promise<{ subdomain: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subdomain } = await params;

  const domain = await db.domain.findFirst({
    where: { hostname: { contains: subdomain }, verified: true },
    include: { portfolio: true },
  });

  if (!domain?.portfolio) return { title: "Portföy Bulunamadı" };

  const content = domain.portfolio.content as Record<string, unknown>;
  const ai = content?.ai as Record<string, unknown> | undefined;
  const profile = content?.profile as ProfileData | undefined;

  return {
    title: (ai?.metaTitle as string) ?? domain.portfolio.title,
    description: (ai?.metaDescription as string) ?? "",
    openGraph: {
      title: (ai?.metaTitle as string) ?? domain.portfolio.title,
      description: (ai?.ogDescription as string) ?? "",
      type: "profile",
    },
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { subdomain } = await params;

  const domain = await db.domain.findFirst({
    where: { hostname: { contains: subdomain }, verified: true },
    include: {
      portfolio: {
        include: { user: { select: { name: true, image: true } } },
      },
    },
  });

  if (!domain?.portfolio || domain.portfolio.status !== "PUBLISHED") {
    notFound();
  }

  // Track analytics (fire and forget)
  const hdrs = await headers();
  db.analyticsEvent
    .create({
      data: {
        portfolioId: domain.portfolio.id,
        type: "PAGE_VIEW",
        referrer: hdrs.get("referer") ?? undefined,
        userAgent: hdrs.get("user-agent") ?? undefined,
        ip: hdrs.get("x-forwarded-for")?.split(",")[0].trim() ?? undefined,
      },
    })
    .catch(() => {});

  const content = domain.portfolio.content as Record<string, unknown>;
  const profile = content?.profile as ProfileData;
  const aiContent = content?.ai as Record<string, unknown>;
  const theme = domain.portfolio.theme;

  const props = { profile, aiContent, portfolio: domain.portfolio };

  if (theme === "MINIMAL") return <MinimalTheme {...props} />;
  if (theme === "GLASS") return <GlassTheme {...props} />;
  return <AuroraTheme {...props} />;
}
