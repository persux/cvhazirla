"use client";

import { useState, KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SkillsInputProps {
  value: string[];
  onChange: (val: string[]) => void;
  onNext: (val: unknown) => void;
  loading?: boolean;
}

export function SkillsInput({ value, onChange, onNext, loading }: SkillsInputProps) {
  const skills = Array.isArray(value) ? value : [];
  const [input, setInput] = useState("");

  const addSkill = (raw: string) => {
    const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);
    const newSkills = [...new Set([...skills, ...parts])].slice(0, 50);
    onChange(newSkills);
    setInput("");
  };

  const removeSkill = (skill: string) => {
    onChange(skills.filter((s) => s !== skill));
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (input.trim()) addSkill(input);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="örn: React, Python, Proje Yönetimi"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          hint="Enter veya virgül ile ekle"
          autoFocus
          aria-label="Beceri ekle"
        />
        <Button
          type="button"
          variant="secondary"
          onClick={() => { if (input.trim()) addSkill(input); }}
          className="shrink-0"
          aria-label="Beceriyi listeye ekle"
        >
          Ekle
        </Button>
      </div>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2" role="list" aria-label="Eklenen beceriler">
          {skills.map((skill) => (
            <span
              key={skill}
              role="listitem"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-200 text-sm"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="text-purple-400 hover:text-white transition-colors"
                aria-label={`${skill} becerisini kaldır`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <Button
        onClick={() => onNext(skills)}
        disabled={skills.length === 0 || loading}
        loading={loading}
        className="w-full"
      >
        Devam Et ({skills.length} beceri eklendi)
      </Button>
    </div>
  );
}
