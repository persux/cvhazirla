import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { audit } from "@/lib/audit";
import { z } from "zod";

const Schema = z.object({
  action: z.enum(["suspend", "unsuspend", "delete", "make_admin", "remove_admin"]),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();

  // Require ADMIN role — server-side check, not just UI
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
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

  const { action } = parsed.data;

  // Can't act on yourself
  if (id === session.user.id) {
    return NextResponse.json({ error: "Kendi hesabınıza işlem yapamazsınız" }, { status: 400 });
  }

  const targetUser = await db.user.findUnique({ where: { id } });
  if (!targetUser) {
    return NextResponse.json({ error: "Kullanıcı bulunamadı" }, { status: 404 });
  }

  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  switch (action) {
    case "suspend":
      await db.user.update({ where: { id }, data: { status: "SUSPENDED" } });
      await audit("USER_SUSPENDED", { userId: session.user.id, entity: "User", entityId: id, ip });
      break;

    case "unsuspend":
      await db.user.update({ where: { id }, data: { status: "ACTIVE" } });
      await audit("USER_SUSPENDED", { userId: session.user.id, entity: "User", entityId: id, metadata: { action: "unsuspend" }, ip });
      break;

    case "delete":
      await db.user.update({ where: { id }, data: { status: "DELETED" } });
      await audit("USER_DELETED", { userId: session.user.id, entity: "User", entityId: id, ip });
      break;

    case "make_admin":
      await db.user.update({ where: { id }, data: { role: "ADMIN" } });
      await audit("ROLE_CHANGED", { userId: session.user.id, entity: "User", entityId: id, metadata: { newRole: "ADMIN" }, ip });
      break;

    case "remove_admin":
      await db.user.update({ where: { id }, data: { role: "USER" } });
      await audit("ROLE_CHANGED", { userId: session.user.id, entity: "User", entityId: id, metadata: { newRole: "USER" }, ip });
      break;
  }

  return NextResponse.json({ ok: true });
}
