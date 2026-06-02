"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

interface Project {
  name: string;
  description: string;
  url?: string;
  github?: string;
  technologies: string[];
}

interface ProjectFormProps {
  value: unknown[];
  onChange: (val: unknown[]) => void;
  onNext: (val: unknown) => void;
  onSkip?: () => void;
  loading?: boolean;
}

const empty: Project = { name: "", description: "", url: "", github: "", technologies: [] };

export function ProjectForm({ value, onChange, onNext, onSkip, loading }: ProjectFormProps) {
  const items = (Array.isArray(value) ? value : []) as Project[];
  const [form, setForm] = useState<Project>(empty);
  const [adding, setAdding] = useState(items.length === 0);

  const handleAdd = () => {
    if (!form.name.trim() || !form.description.trim()) return;
    onChange([...items, { ...form }]);
    setForm(empty);
    setAdding(false);
  };

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="glass-card p-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-white font-medium text-sm">{item.name}</p>
            <p className="text-slate-400 text-xs line-clamp-1">{item.description}</p>
          </div>
          <button
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            className="text-slate-500 hover:text-red-400 transition-colors"
            aria-label={`${item.name} projesini kaldır`}
          >×</button>
        </div>
      ))}

      {adding ? (
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-white font-medium text-sm">Proje Ekle</h3>
          <Input
            label="Proje Adı"
            placeholder="E-ticaret Platformu"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Textarea
            label="Açıklama"
            placeholder="Ne yaptın, ne öğrendin, ne çözdün..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Canlı URL (isteğe bağlı)"
              placeholder="https://projem.com"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
            />
            <Input
              label="GitHub (isteğe bağlı)"
              placeholder="https://github.com/..."
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
            />
          </div>
          <Input
            label="Teknolojiler (virgülle)"
            placeholder="React, Next.js, PostgreSQL"
            value={form.technologies.join(", ")}
            onChange={(e) =>
              setForm({ ...form, technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
            }
          />
          <div className="flex gap-3">
            <Button onClick={handleAdd} className="flex-1">Ekle</Button>
            {items.length > 0 && <Button variant="ghost" onClick={() => setAdding(false)}>İptal</Button>}
          </div>
        </div>
      ) : (
        <Button variant="secondary" className="w-full" onClick={() => setAdding(true)}>
          + Başka Proje Ekle
        </Button>
      )}

      <div className="flex gap-3">
        <Button onClick={() => onNext(items)} disabled={loading} loading={loading} className="flex-1">
          Devam Et {items.length > 0 ? `(${items.length} proje)` : ""}
        </Button>
        {onSkip && items.length === 0 && (
          <Button variant="ghost" onClick={onSkip} disabled={loading}>Atla</Button>
        )}
      </div>
    </div>
  );
}
