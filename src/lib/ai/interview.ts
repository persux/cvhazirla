import OpenAI from "openai";
import type { ProfileData } from "@/lib/validators/profile";

// Lazy init — avoid build-time env errors
function getOpenAI() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
}

export interface InterviewStep {
  id: string;
  question: string;
  field: keyof ProfileData | string;
  type: "text" | "textarea" | "list" | "upload" | "experience" | "education" | "project";
  placeholder?: string;
  hint?: string;
  optional?: boolean;
}

export const INTERVIEW_STEPS: InterviewStep[] = [
  {
    id: "name",
    question: "Merhaba! 👋 Seni tanımak istiyorum. Adın ve soyadın nedir?",
    field: "fullName",
    type: "text",
    placeholder: "Adın Soyadın",
    hint: "Portföyünde görünecek tam adın",
  },
  {
    id: "title",
    question: "Harika! Peki kendini profesyonel olarak nasıl tanımlarsın? Unvanın veya alanın nedir?",
    field: "title",
    type: "text",
    placeholder: "örn: Senior Frontend Developer, UX Designer, Makine Mühendisi",
    hint: "LinkedIn'deki unvanın gibi düşün",
  },
  {
    id: "photo",
    question: "Şimdi bir profil fotoğrafı yükleyelim. Profesyonel, yüzün net görünen bir fotoğraf olsun 📸",
    field: "photoKey",
    type: "upload",
    hint: "JPEG veya PNG, maks 5MB. İstersen atlayabilirsin.",
    optional: true,
  },
  {
    id: "summary",
    question: "Kendini birkaç cümleyle anlat. Ne yapıyorsun, ne konuda iyisin, ne arıyorsun?",
    field: "summary",
    type: "textarea",
    placeholder: "Kısa bir özgeçmiş özeti...",
    hint: "2-4 cümle yeterli. AI bunu geliştirecek.",
    optional: true,
  },
  {
    id: "experience",
    question: "Çalışma deneyimlerini ekleyelim. En son veya en önemli pozisyonundan başla.",
    field: "experiences",
    type: "experience",
    hint: "Birden fazla deneyim ekleyebilirsin",
  },
  {
    id: "education",
    question: "Eğitim geçmişin? Üniversite, lise veya diğer okul bilgilerini ekle.",
    field: "educations",
    type: "education",
    hint: "En son eğitiminden başla",
  },
  {
    id: "skills",
    question: "Hangi becerilere sahipsin? Teknik ve/veya kişisel yetkinliklerin neler?",
    field: "skills",
    type: "list",
    placeholder: "örn: React, Python, Proje Yönetimi, İngilizce",
    hint: "Virgülle ayırarak yaz veya enter'a bas",
  },
  {
    id: "projects",
    question: "Öne çıkarmak istediğin projeler var mı? Portföyüne ekleyelim.",
    field: "projects",
    type: "project",
    hint: "Kişisel projeler, freelance işler, açık kaynak katkılar",
    optional: true,
  },
  {
    id: "contact",
    question: "Son olarak iletişim bilgilerin. İşverenler veya müşteriler sana nasıl ulaşsın?",
    field: "contact",
    type: "text",
    placeholder: "E-posta, telefon, LinkedIn, GitHub...",
    hint: "En az e-posta adresi ekle",
  },
];

export async function generatePortfolioContent(
  profileData: ProfileData,
): Promise<{ content: Record<string, unknown>; usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number } | null }> {
  const prompt = `Sen deneyimli bir kariyer danışmanı ve içerik yazarısın. Aşağıdaki kişisel bilgilere dayanarak profesyonel bir portföy web sitesi için içerik üret. İçerik Türkçe olsun.

Kişi Bilgileri:
${JSON.stringify(profileData, null, 2)}

Şu bölümler için içerik üret:
1. hero: Etkileyici, kişiye özel hero başlığı ve alt başlığı (max 2 cümle)
2. about: Kapsamlı, birinci şahıs anlatımıyla "Hakkımda" paragrafı (3-4 cümle, güçlü ve özgün)
3. experienceHighlights: Her deneyim için 2-3 madde halinde öne çıkan başarılar/sorumluluklar
4. skillGroups: Becerileri kategorilere ayır (Teknik, Araçlar, Soft Skills, Diller)
5. metaTitle: SEO için sayfa başlığı (max 60 karakter)
6. metaDescription: SEO için açıklama (max 160 karakter)
7. ogDescription: Open Graph paylaşım metni (max 200 karakter)

Yanıtı SADECE geçerli JSON olarak döndür, başka hiçbir şey yazma.`;

  const response = await getOpenAI().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 2000,
  });

  const rawContent = response.choices[0].message.content;
  if (!rawContent) throw new Error("AI içerik üretemedi");

  return {
    content: JSON.parse(rawContent),
    usage: response.usage ?? null,
  };
}

export async function streamInterviewResponse(
  userMessage: string,
  context: Partial<ProfileData>,
  currentStep: string,
): Promise<ReadableStream<Uint8Array>> {
  const systemPrompt = `Sen cvhazırla platformunun AI asistanısın. Kullanıcının profesyonel portföy web sitesi oluşturmasına yardım ediyorsun.
Şu an ${currentStep} adımındasın.
Mevcut bağlam: ${JSON.stringify(context)}

Kurallar:
- Kısa, samimi ve motive edici ol
- Türkçe konuş
- Teknik jargon kullanma
- Kullanıcının cevabını yapılandırılmış veriyle ilişkilendir
- Eksik veya belirsiz bilgi varsa kibarca netleştirici soru sor`;

  const stream = await getOpenAI().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
    stream: true,
    max_tokens: 500,
    temperature: 0.6,
  });

  return new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content ?? "";
        if (text) {
          controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ text })}\n\n`));
        }
      }
      controller.enqueue(new TextEncoder().encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
}

export function suggestSubdomain(fullName: string): string {
  return fullName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 30);
}
