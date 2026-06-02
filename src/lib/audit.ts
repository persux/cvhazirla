import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

type AuditAction =
  | "USER_REGISTERED"
  | "USER_LOGIN"
  | "USER_LOGOUT"
  | "USER_SUSPENDED"
  | "USER_DELETED"
  | "ROLE_CHANGED"
  | "PORTFOLIO_CREATED"
  | "PORTFOLIO_PUBLISHED"
  | "PORTFOLIO_UNPUBLISHED"
  | "PORTFOLIO_UPDATED"
  | "PORTFOLIO_DELETED"
  | "DOMAIN_ADDED"
  | "DOMAIN_VERIFIED"
  | "ASSET_UPLOADED"
  | "PROFILE_UPDATED";

export async function audit(
  action: AuditAction,
  opts: {
    userId?: string;
    entity: string;
    entityId?: string;
    metadata?: Record<string, unknown>;
    ip?: string;
  },
) {
  try {
    await db.auditLog.create({
      data: {
        userId: opts.userId,
        action,
        entity: opts.entity,
        entityId: opts.entityId,
        metadata: opts.metadata as Prisma.InputJsonValue | undefined,
        ip: opts.ip,
      },
    });
  } catch {
    // Audit log failure must not break main flow
    console.error("Audit log failed:", action);
  }
}
