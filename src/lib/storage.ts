import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { nanoid } from "nanoid";

const s3 = new S3Client({
  region: process.env.S3_REGION!,
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.S3_BUCKET_NAME!;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateUpload(
  mimeType: string,
  size: number,
): { valid: boolean; error?: string } {
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    return { valid: false, error: "Sadece JPEG, PNG ve WebP destekleniyor." };
  }
  if (size > MAX_FILE_SIZE) {
    return { valid: false, error: "Dosya 5 MB'dan büyük olamaz." };
  }
  return { valid: true };
}

export async function getPresignedUploadUrl(
  userId: string,
  mimeType: string,
  purpose: "photo" | "asset" = "photo",
): Promise<{ url: string; key: string }> {
  const ext = mimeType.split("/")[1];
  const key = `${purpose}s/${userId}/${nanoid()}.${ext}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: mimeType,
    Metadata: { userId, purpose },
    // SSE-S3 server-side encryption
    ServerSideEncryption: "AES256",
  });

  const url = await getSignedUrl(s3, command, { expiresIn: 300 }); // 5 min
  return { url, key };
}

export async function deleteAsset(key: string): Promise<void> {
  await s3.send(
    new DeleteObjectCommand({ Bucket: BUCKET, Key: key }),
  );
}

export function getPublicUrl(key: string): string {
  return `https://${BUCKET}.s3.${process.env.S3_REGION}.amazonaws.com/${key}`;
}
