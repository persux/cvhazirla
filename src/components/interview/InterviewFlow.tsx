"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { INTERVIEW_STEPS } from "@/lib/ai/interview";
import { StepRenderer } from "./StepRenderer";
import { ProgressBar } from "./ProgressBar";

interface InterviewFlowProps {
  userId: string;
  userName: string;
  initialStep: number;
  initialData: Record<string, unknown>;
}

export function InterviewFlow({
  userId,
  userName,
  initialStep,
  initialData,
}: InterviewFlowProps) {
  const [step, setStep] = useState(initialStep);
  const [data, setData] = useState<Record<string, unknown>>(initialData);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [streamingMsg, setStreamingMsg] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentStep = INTERVIEW_STEPS[step];
  const isLast = step === INTERVIEW_STEPS.length - 1;

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [step, streamingMsg]);

  const saveProgress = useCallback(
    async (updatedData: Record<string, unknown>, currentStepIdx: number) => {
      setSaving(true);
      try {
        await fetch("/api/profile/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: updatedData,
            step: currentStepIdx,
            completed: false,
          }),
        });
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  const handleNext = useCallback(
    async (fieldValue: unknown) => {
      const updatedData = { ...data, [currentStep.field]: fieldValue };
      setData(updatedData);
      await saveProgress(updatedData, step + 1);

      if (isLast) {
        // Generate portfolio
        setGenerating(true);
        try {
          const res = await fetch("/api/portfolio/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ profileData: updatedData }),
          });
          if (res.ok) {
            window.location.href = "/dashboard";
          } else {
            const err = await res.json().catch(() => ({}));
            console.error("Portfolio generate failed:", err);
            setGenerating(false);
            setAiMessage(
              (err as { error?: string }).error ?? "Portföy oluşturulamadı. Lütfen tekrar deneyin.",
            );
          }
        } catch {
          setGenerating(false);
          setAiMessage("Bağlantı hatası. Lütfen tekrar deneyin.");
        }
      } else {
        setStep((s) => s + 1);
      }
    },
    [data, currentStep, step, isLast, saveProgress],
  );

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const handleSkip = useCallback(async () => {
    if (!currentStep.optional) return;
    await saveProgress(data, step + 1);
    setStep((s) => s + 1);
  }, [currentStep, data, step, saveProgress]);

  if (generating) {
    return <GeneratingScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-[#0a0a16]/95 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-xs">CV</span>
              </div>
              <span className="font-medium text-white text-sm">
                Portföy Oluşturucu
              </span>
            </div>
            <span className="text-xs text-slate-500">
              {step + 1} / {INTERVIEW_STEPS.length}
            </span>
          </div>
          <ProgressBar current={step} total={INTERVIEW_STEPS.length} />
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 max-w-2xl w-full mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* AI message bubble */}
            <div className="flex gap-3 mb-8">
              <div
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-lg shrink-0 shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                aria-hidden="true"
              >
                🤖
              </div>
              <div className="flex-1">
                <div className="glass-card px-5 py-4 rounded-2xl rounded-tl-none">
                  <p className="text-white leading-relaxed">
                    {currentStep.question.replace("{name}", userName.split(" ")[0] ?? "")}
                  </p>
                  {currentStep.hint && (
                    <p className="text-slate-500 text-xs mt-2">{currentStep.hint}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Error message */}
            {aiMessage && (
              <div
                className="ml-13 mb-4 px-4 py-3 rounded-xl text-sm text-red-300 border border-red-500/20"
                style={{ background: "rgba(239,68,68,0.08)" }}
                role="alert"
              >
                {aiMessage}
              </div>
            )}

            {/* Step input */}
            <div className="ml-13">
              <StepRenderer
                step={currentStep}
                value={data[currentStep.field]}
                onNext={handleNext}
                onSkip={currentStep.optional ? handleSkip : undefined}
                userId={userId}
                loading={saving || generating}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        <div ref={chatEndRef} />
      </div>

      {/* Bottom navigation */}
      <div className="sticky bottom-0 bg-[#0a0a16]/95 backdrop-blur-xl border-t border-white/5 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            disabled={step === 0 || saving || generating}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Geri
          </Button>

          {saving && (
            <span className="text-xs text-slate-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              Kaydediliyor...
            </span>
          )}

        </div>
      </div>
    </div>
  );
}

const GENERATION_STEPS = [
  "Cevaplarınız analiz ediliyor...",
  "Profesyonel özet yazılıyor...",
  "Deneyimler optimize ediliyor...",
  "SEO etiketleri oluşturuluyor...",
  "Alan adı atanıyor...",
  "Portföy yayına alınıyor...",
];

function GeneratingScreen() {
  const [currentMsgIdx, setCurrentMsgIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentMsgIdx((i) => (i + 1) % GENERATION_STEPS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background orbs */}
      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.18), transparent 70%)",
          filter: "blur(80px)",
          animation: "pulse 3s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.12), transparent 70%)",
          filter: "blur(80px)",
          animation: "pulse 3s ease-in-out infinite 1.5s",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center max-w-md w-full" role="status" aria-live="polite" aria-label="Portföy oluşturuluyor">
        {/* Animated icon */}
        <div className="relative inline-flex mb-10">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
              boxShadow: "0 0 50px rgba(124,58,237,0.4)",
            }}
            aria-hidden="true"
          >
            🤖
          </div>
          {/* Spinning ring */}
          <div
            className="absolute inset-0 rounded-3xl border-2 border-transparent animate-spin"
            style={{
              borderTopColor: "rgba(167,139,250,0.6)",
              borderRightColor: "rgba(6,182,212,0.3)",
              animationDuration: "2s",
            }}
            aria-hidden="true"
          />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
          Portföyünüz Oluşturuluyor
        </h2>

        <p className="text-slate-400 mb-10 leading-relaxed">
          Yapay zeka cevaplarınızdan profesyonel içerik üretiyor.
          Bu birkaç saniye sürebilir.
        </p>

        {/* Step indicator */}
        <div
          className="rounded-2xl px-6 py-4 mb-8 border border-white/8"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <div className="flex items-center gap-3">
            <span className="w-5 h-5 rounded-full border-2 border-purple-400 border-t-transparent animate-spin shrink-0" aria-hidden="true" />
            <span className="text-sm text-white font-medium transition-all duration-500">
              {GENERATION_STEPS[currentMsgIdx]}
            </span>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2" aria-hidden="true">
          {GENERATION_STEPS.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-500"
              style={{
                width: i === currentMsgIdx ? "20px" : "6px",
                height: "6px",
                background:
                  i === currentMsgIdx
                    ? "linear-gradient(90deg, #7c3aed, #06b6d4)"
                    : i < currentMsgIdx
                    ? "rgba(167,139,250,0.5)"
                    : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
