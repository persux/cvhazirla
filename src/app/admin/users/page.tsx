import { db } from "@/lib/db";
import { UserTable } from "@/components/admin/UserTable";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Kullanıcılar" };

interface PageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function AdminUsersPage({ searchParams }: PageProps) {
  const { q, page } = await searchParams;
  const currentPage = parseInt(page ?? "1");
  const pageSize = 20;

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { email: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [users, total] = await Promise.all([
    db.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      include: {
        _count: { select: { portfolios: true } },
      },
    }),
    db.user.count({ where }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Kullanıcılar</h1>
          <p className="text-slate-400 mt-1">{total} kullanıcı</p>
        </div>
      </div>

      <UserTable users={users} total={total} page={currentPage} pageSize={pageSize} query={q ?? ""} />
    </div>
  );
}
