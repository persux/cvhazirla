"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
  technologies: string[];
}

interface ExperienceFormProps {
  value: unknown[];
  onChange: (val: unknown[]) => void;
  onNext: (val: unknown) => void;
  loading?: boolean;
}

const empty: Experience = {
  company: "",
  position: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  technologies: [],
};

export function ExperienceForm({ value, onChange, onNext, loading }: ExperienceFormProps) {
  const items = (Array.isArray(value) ? value : []) as Experience[];
  const [form, setForm] = useState<Experience>(empty);
  const [adding, setAdding] = useState(items.length === 0);
  const [errors, setErrors] = useState<Partial<Experience>>({});

  const validate = (): boolean => {
    const e: Partial<Experience> = {};
    if (!form.company.trim()) e.company = "Şirket adı gerekli";
    if (!form.position.trim()) e.position = "Pozisyon gerekli";
    if (!form.startDate) e.startDate = "Başlangıç tarihi gerekli";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAdd = () => {
    if (!validate()) return;
    const updated = [...items, { ...form, technologies: form.technologies }];
    onChange(updated);
    setForm(empty);
    setAdding(false);
  };

  const handleRemove = (i: number) => {
    onChange(items.filter((_, idx) => idx !== i));
  };

  return (
    <div className="space-y-4">
      {/* Existing items */}
      {items.length > 0 && (
        <div className="space-y-3" aria-label="Eklenen deneyimler">
          {items.map((item, i) => (
            <div key={i} className="glass-card p-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-white font-medium text-sm">{item.position}</p>
                <p className="text-slate-400 text-xs">{item.company} · {item.startDate} — {item.current ? "Günümüz" : item.endDate}</p>
              </div>
              <button
                onClick={() => handleRemove(i)}
                className="text-slate-500 hover:text-red-400 transition-colors shrink-0"
                aria-label={`${item.company} deneyimini kaldır`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add form */}
      {adding ? (
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-white font-medium text-sm">Deneyim Ekle</h3>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Şirket"
              placeholder="Google, Startup Inc."
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              error={errors.company}
            />
            <Input
              label="Pozisyon"
              placeholder="Yazılım Mühendisi"
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              error={errors.position}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Başlangıç"
              type="month"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              error={errors.startDate}
            />
            {!form.current && (
              <Input
                label="Bitiş"
                type="month"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              />
            )}
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.checked, endDate: "" })}
              className="w-4 h-4 rounded accent-purple-500"
            />
            <span className="text-sm text-slate-300">Şu an burada çalışıyorum</span>
          </label>
          <Textarea
            label="Açıklama (isteğe bağlı)"
            placeholder="Neler yaptın, hangi projelerde çalıştın..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <Input
            label="Teknolojiler (virgülle ayır)"
            placeholder="React, Node.js, PostgreSQL"
            value={form.technologies.join(", ")}
            onChange={(e) =>
              setForm({
                ...form,
                technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
              })
            }
          />
          <div className="flex gap-3">
            <Button onClick={handleAdd} className="flex-1">Ekle</Button>
            {items.length > 0 && (
              <Button variant="ghost" onClick={() => setAdding(false)}>İptal</Button>
            )}
          </div>
        </div>
      ) : (
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => setAdding(true)}
        >
          + Başka Deneyim Ekle
        </Button>
      )}

      <Button
        onClick={() => onNext(items)}
        disabled={items.length === 0 || loading}
        loading={loading}
        className="w-full"
      >
        Devam Et ({items.length} deneyim)
      </Button>
    </div>
  );
}
