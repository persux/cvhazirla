"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import type { InterviewStep } from "@/lib/ai/interview";
import { PhotoUploader } from "./PhotoUploader";
import { ExperienceForm } from "./ExperienceForm";
import { EducationForm } from "./EducationForm";
import { ProjectForm } from "./ProjectForm";
import { ContactForm } from "./ContactForm";
import { SkillsInput } from "./SkillsInput";

interface StepRendererProps {
  step: InterviewStep;
  value: unknown;
  onNext: (val: unknown) => void;
  onSkip?: () => void;
  userId: string;
  loading?: boolean;
}

export function StepRenderer({
  step,
  value,
  onNext,
  onSkip,
  userId,
  loading,
}: StepRendererProps) {
  const [localVal, setLocalVal] = useState<unknown>(value ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!localVal && !step.optional) return;
    onNext(localVal);
  };

  if (step.type === "upload") {
    return (
      <PhotoUploader
        userId={userId}
        value={localVal as string | undefined}
        onChange={setLocalVal}
        onNext={onNext}
        onSkip={onSkip}
        loading={loading}
      />
    );
  }

  if (step.type === "experience") {
    return (
      <ExperienceForm
        value={localVal as unknown[]}
        onChange={setLocalVal}
        onNext={onNext}
        loading={loading}
      />
    );
  }

  if (step.type === "education") {
    return (
      <EducationForm
        value={localVal as unknown[]}
        onChange={setLocalVal}
        onNext={onNext}
        loading={loading}
      />
    );
  }

  if (step.type === "project") {
    return (
      <ProjectForm
        value={localVal as unknown[]}
        onChange={setLocalVal}
        onNext={onNext}
        onSkip={onSkip}
        loading={loading}
      />
    );
  }

  if (step.field === "contact") {
    return (
      <ContactForm
        value={localVal as Record<string, string> | undefined}
        onChange={setLocalVal}
        onNext={onNext}
        loading={loading}
      />
    );
  }

  if (step.type === "list") {
    return (
      <SkillsInput
        value={localVal as string[]}
        onChange={setLocalVal}
        onNext={onNext}
        loading={loading}
      />
    );
  }

  // Default: text / textarea
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {step.type === "textarea" ? (
        <Textarea
          placeholder={step.placeholder}
          value={localVal as string}
          onChange={(e) => setLocalVal(e.target.value)}
          rows={5}
          autoFocus
          aria-label={step.question}
        />
      ) : (
        <Input
          type="text"
          placeholder={step.placeholder}
          value={localVal as string}
          onChange={(e) => setLocalVal(e.target.value)}
          autoFocus
          aria-label={step.question}
        />
      )}

      <div className="flex gap-3">
        <Button
          type="submit"
          loading={loading}
          disabled={!localVal && !step.optional}
          className="flex-1"
        >
          {loading ? "Kaydediliyor..." : "Devam Et"}
          {!loading && (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          )}
        </Button>
        {onSkip && (
          <Button type="button" variant="ghost" onClick={onSkip} disabled={loading}>
            Atla
          </Button>
        )}
      </div>
    </form>
  );
}
