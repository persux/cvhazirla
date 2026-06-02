import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import { generatePortfolioContent, suggestSubdomain } from "@/lib/ai/interview";
import { aiRateLimit } from "@/lib/redis";
import { ProfileDataSchema } from "@/lib/validators/profile";
import { audit } from "@/lib/audit";
import { z } from "zod";

const Schema = z.object({
  profileData: z.record(z.string(), z.unknown()),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { success } = await aiRateLimit.limit(session.user.id);
  if (!success) {
    return NextResponse.json(
      { error: "AI kullanım limitine ulaştınız. Lütfen bekleyin." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz veri" }, { status: 422 });
  }

  const profileParsed = ProfileDataSchema.safeParse(parsed.data.profileData);
  if (!profileParsed.success) {
    return NextResponse.json(
      { error: "Profil verisi eksik veya hatalı", details: profileParsed.error.flatten() },
      { status: 422 },
    );
  }

  const profileData = profileParsed.data;
  const profileJson = profileData as unknown as Prisma.InputJsonValue;

  await db.profile.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      data: profileJson,
      step: 9,
      completed: true,
    },
    update: {
      data: profileJson,
      completed: true,
    },
  });

  const { content: aiContent, usage: aiUsage } = await generatePortfolioContent(profileData);

  const suggestedBase = suggestSubdomain(profileData.fullName);
  let subdomain = suggestedBase;
  let attempt = 0;

  while (attempt < 10) {
    const existing = await db.domain.findUnique({
      where: { hostname: `${subdomain}.cvhazirla.app` },
    });
    if (!existing) break;
    attempt++;
    subdomain = `${suggestedBase}-${attempt}`;
  }

  const contentJson = {
    profile: profileData,
    ai: aiContent,
  } as unknown as Prisma.InputJsonValue;

  const portfolio = await db.portfolio.create({
    data: {
      userId: session.user.id,
      title: `${profileData.fullName} — Portföy`,
      content: contentJson,
      theme: "AURORA",
      status: "DRAFT",
      subdomain,
    },
  });

  await db.domain.create({
    data: {
      userId: session.user.id,
      portfolioId: portfolio.id,
      hostname: `${subdomain}.cvhazirla.app`,
      type: "SUBDOMAIN",
      verified: true,
    },
  });

  // Track AI usage for cost monitoring
  if (aiUsage) {
    await db.aiUsage.create({
      data: {
        userId: session.user.id,
        model: "gpt-4o-mini",
        promptTokens: aiUsage.prompt_tokens ?? 0,
        completion: aiUsage.completion_tokens ?? 0,
        totalTokens: aiUsage.total_tokens ?? 0,
        costUsd: ((aiUsage.prompt_tokens ?? 0) * 0.00000015) + ((aiUsage.completion_tokens ?? 0) * 0.0000006),
        purpose: "portfolio_generate",
      },
    }).catch(() => {});
  }

  await audit("PORTFOLIO_CREATED", {
    userId: session.user.id,
    entity: "Portfolio",
    entityId: portfolio.id,
  });

  return NextResponse.json({
    portfolioId: portfolio.id,
    subdomain,
    redirect: "/dashboard",
  });
}
