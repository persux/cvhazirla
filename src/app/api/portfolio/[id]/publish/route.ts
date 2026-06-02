import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { audit } from "@/lib/audit";
import { z } from "zod";

const Schema = z.object({
  action: z.enum(["publish", "unpublish"]),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz aksiyon" }, { status: 422 });
  }

  // Ownership check — user can only publish their own portfolios
  const portfolio = await db.portfolio.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!portfolio) {
    return NextResponse.json({ error: "Portföy bulunamadı" }, { status: 404 });
  }

  const { action } = parsed.data;
  const newStatus = action === "publish" ? "PUBLISHED" : "UNPUBLISHED";

  await db.portfolio.update({
    where: { id },
    data: {
      status: newStatus,
      publishedAt: action === "publish" ? new Date() : undefined,
    },
  });

  await audit(action === "publish" ? "PORTFOLIO_PUBLISHED" : "PORTFOLIO_UNPUBLISHED", {
    userId: session.user.id,
    entity: "Portfolio",
    entityId: id,
  });

  return NextResponse.json({ ok: true, status: newStatus });
}
