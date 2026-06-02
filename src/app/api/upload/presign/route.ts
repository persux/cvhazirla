import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getPresignedUploadUrl, validateUpload } from "@/lib/storage";
import { uploadRateLimit } from "@/lib/redis";
import { z } from "zod";
import { audit } from "@/lib/audit";

const Schema = z.object({
  mimeType: z.string(),
  size: z.number().positive(),
  purpose: z.enum(["photo", "asset"]).default("photo"),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Rate limiting
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await uploadRateLimit.limit(session.user.id);
  if (!success) {
    return NextResponse.json(
      { error: "Çok fazla yükleme isteği. Lütfen bekleyin." },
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
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 422 });
  }

  const { mimeType, size, purpose } = parsed.data;

  // Validate file
  const validation = validateUpload(mimeType, size);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 422 });
  }

  const { url, key } = await getPresignedUploadUrl(session.user.id, mimeType, purpose);

  await audit("ASSET_UPLOADED", {
    userId: session.user.id,
    entity: "Asset",
    ip,
  });

  return NextResponse.json({ url, key });
}
