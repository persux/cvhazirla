import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";

const SaveSchema = z.object({
  data: z.record(z.string(), z.unknown()),
  step: z.number().int().min(0).max(20),
  completed: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = SaveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const { data, step, completed } = parsed.data;
  const jsonData = data as Prisma.InputJsonValue;

  const profile = await db.profile.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      data: jsonData,
      step,
      completed: completed ?? false,
    },
    update: {
      data: jsonData,
      step,
      ...(completed !== undefined && { completed }),
    },
  });

  if (completed) {
    await audit("PROFILE_UPDATED", {
      userId: session.user.id,
      entity: "Profile",
      entityId: profile.id,
    });
  }

  return NextResponse.json({ ok: true });
}
