import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";
import { audit } from "@/lib/audit";

const UpdateSchema = z.object({
  theme: z.enum(["AURORA", "MINIMAL", "GLASS", "DARK"]).optional(),
  title: z.string().min(1).max(120).optional(),
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const portfolio = await db.portfolio.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!portfolio) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await db.portfolio.update({
    where: { id },
    data: parsed.data,
  });

  await audit("PORTFOLIO_UPDATED", {
    userId: session.user.id,
    entity: "Portfolio",
    entityId: id,
    metadata: parsed.data,
  });

  return NextResponse.json(updated);
}
