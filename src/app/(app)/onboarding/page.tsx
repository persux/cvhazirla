import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { InterviewFlow } from "@/components/interview/InterviewFlow";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portföyünü Oluştur",
};

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/giris");

  const profile = await db.profile.findUnique({
    where: { userId: session.user.id },
  });

  // Already completed → go to dashboard
  if (profile?.completed) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0a0a16]">
      <InterviewFlow
        userId={session.user.id}
        userName={session.user.name ?? ""}
        initialStep={profile?.step ?? 0}
        initialData={(profile?.data as Record<string, unknown>) ?? {}}
      />
    </div>
  );
}
