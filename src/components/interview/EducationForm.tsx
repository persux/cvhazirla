"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Education {
  school: string;
  degree?: string;
  field?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
}

interface EducationFormProps {
  value: unknown[];
  onChange: (val: unknown[]) => void;
  onNext: (val: unknown) => void;
  loading?: boolean;
}

const empty: Education = { school: "", degree: "", field: "", startDate: "", endDate: "", current: false };

export function EducationForm({ value, onChange, onNext, loading }: EducationFormProps) {
  const items = (Array.isArray(value) ? value : []) as Education[];
  const [form, setForm] = useState<Education>(empty);
  const [adding, setAdding] = useState(items.length === 0);
  const [errors, setErrors] = useState<Partial<Education>>({});

  const validate = () => {
    const e: Partial<Education> = {};
    if (!form.school.trim()) e.school = "Okul adı gerekli";
    if (!form.startDate) e.startDate = "Başlangıç tarihi gerekli";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleAdd = () => {
    if (!validate()) return;
    onChange([...items, { ...form }]);
    setForm(empty);
    setAdding(false);
  };

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="glass-card p-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-white font-medium text-sm">{item.school}</p>
            <p className="text-slate-400 text-xs">
              {item.degree} {item.field ? `· ${item.field}` : ""} · {item.startDate} — {item.current ? "Günümüz" : item.endDate}
            </p>
          </div>
          <button
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            className="text-slate-500 hover:text-red-400 transition-colors"
            aria-label={`${item.school} eğitimini kaldır`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}

      {adding ? (
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-white font-medium text-sm">Eğitim Ekle</h3>
          <Input
            label="Okul / Üniversite"
            placeholder="İstanbul Teknik Üniversitesi"
            value={form.school}
            onChange={(e) => setForm({ ...form, school: e.target.value })}
            error={errors.school}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Derece (isteğe bağlı)"
              placeholder="Lisans, Yüksek Lisans"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
            />
            <Input
              label="Bölüm (isteğe bağlı)"
              placeholder="Bilgisayar Mühendisliği"
              value={form.field}
              onChange={(e) => setForm({ ...form, field: e.target.value })}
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
              onChange={(e) => setForm({ ...form, current: e.target.checked })}
              className="w-4 h-4 rounded accent-purple-500"
            />
            <span className="text-sm text-slate-300">Hâlâ devam ediyor</span>
          </label>
          <div className="flex gap-3">
            <Button onClick={handleAdd} className="flex-1">Ekle</Button>
            {items.length > 0 && <Button variant="ghost" onClick={() => setAdding(false)}>İptal</Button>}
          </div>
        </div>
      ) : (
        <Button variant="secondary" className="w-full" onClick={() => setAdding(true)}>
          + Başka Okul Ekle
        </Button>
      )}

      <Button onClick={() => onNext(items)} disabled={items.length === 0 || loading} loading={loading} className="w-full">
        Devam Et ({items.length} eğitim)
      </Button>
    </div>
  );
}
