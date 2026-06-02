import { z } from "zod";

export const CreatePortfolioSchema = z.object({
  title: z.string().min(2).max(200),
  theme: z.enum(["AURORA", "MINIMAL", "GLASS", "DARK"]).default("AURORA"),
  subdomain: z
    .string()
    .min(3)
    .max(50)
    .refine(
      (v) => /^[a-z0-9-]+$/.test(v),
      "Sadece küçük harf, rakam ve - kullanılabilir",
    )
    .optional(),
});

export const UpdatePortfolioSchema = z.object({
  title: z.string().min(2).max(200).optional(),
  theme: z.enum(["AURORA", "MINIMAL", "GLASS", "DARK"]).optional(),
  content: z.record(z.string(), z.unknown()).optional(),
});

export const CustomDomainSchema = z.object({
  hostname: z
    .string()
    .min(4)
    .max(253)
    .refine(
      (v) => /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(v),
      "Geçerli domain adı girin (örn: adsoyad.com)",
    ),
});
