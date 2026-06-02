"use client";

import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";

interface PhotoUploaderProps {
  userId: string;
  value?: string;
  onChange: (key: string | undefined) => void;
  onNext: (val: unknown) => void;
  onSkip?: () => void;
  loading?: boolean;
}

export function PhotoUploader({
  userId,
  value,
  onChange,
  onNext,
  onSkip,
  loading,
}: PhotoUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError("");

      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setError("Sadece JPEG, PNG veya WebP dosyası yükleyebilirsiniz.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError("Dosya 5 MB'dan büyük olamaz.");
        return;
      }

      // Show preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);

      setUploading(true);
      try {
        // Get presigned URL
        const res = await fetch("/api/upload/presign", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mimeType: file.type, size: file.size }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error ?? "Yükleme başarısız");
        }

        const { url, key } = await res.json();

        // Upload to S3
        const uploadRes = await fetch(url, {
          method: "PUT",
          body: file,
          headers: { "Content-Type": file.type },
        });

        if (!uploadRes.ok) throw new Error("S3 yükleme başarısız");

        onChange(key);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Yükleme sırasında hata oluştu.");
        setPreview(null);
        onChange(undefined);
      } finally {
        setUploading(false);
      }
    },
    [onChange],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        className={`relative rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer
          ${isDragging ? "border-purple-500 bg-purple-500/10" : "border-white/15 hover:border-white/25"}
          ${preview ? "border-solid border-white/20" : ""}
        `}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        aria-label="Fotoğraf yüklemek için tıkla veya sürükle bırak"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          aria-label="Fotoğraf seç"
        />

        {preview ? (
          <div className="p-4 flex items-center gap-4">
            <img
              src={preview}
              alt="Seçilen profil fotoğrafı önizlemesi"
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div>
              <p className="text-white text-sm font-medium">Fotoğraf seçildi</p>
              <p className="text-slate-400 text-xs mt-1">Değiştirmek için tıkla</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-10">
            {uploading ? (
              <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center" aria-hidden="true">
                <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <p className="text-slate-300 text-sm">
              {uploading ? "Yükleniyor..." : "Fotoğraf yükle"}
            </p>
            <p className="text-slate-500 text-xs">JPEG, PNG veya WebP — maks 5MB</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-400" role="alert">{error}</p>
      )}

      <div className="flex gap-3">
        <Button
          onClick={() => onNext(value)}
          disabled={!value || uploading || loading}
          loading={loading}
          className="flex-1"
        >
          Devam Et
        </Button>
        {onSkip && (
          <Button variant="ghost" onClick={onSkip} disabled={uploading || loading}>
            Atla
          </Button>
        )}
      </div>
    </div>
  );
}
