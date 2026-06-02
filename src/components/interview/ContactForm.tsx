"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ContactData {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  location?: string;
}

interface ContactFormProps {
  value?: Record<string, string>;
  onChange: (val: unknown) => void;
  onNext: (val: unknown) => void;
  loading?: boolean;
}

export function ContactForm({ value, onChange, onNext, loading }: ContactFormProps) {
  const [form, setForm] = useState<ContactData>({
    email: value?.email ?? "",
    phone: value?.phone ?? "",
    linkedin: value?.linkedin ?? "",
    github: value?.github ?? "",
    website: value?.website ?? "",
    location: value?.location ?? "",
  });
  const [errors, setErrors] = useState<Partial<ContactData>>({});

  const validate = () => {
    const e: Partial<ContactData> = {};
    if (!form.email.trim()) {
      e.email = "E-posta adresi gerekli";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Geçerli e-posta girin";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const data = { ...form };
    onChange(data);
    onNext(data);
  };

  return (
    <div className="space-y-4">
      <Input
        label="E-posta *"
        type="email"
        placeholder="ad@ornek.com"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email}
        autoComplete="email"
        required
        aria-required="true"
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Telefon (isteğe bağlı)"
          placeholder="+90 555 000 0000"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          autoComplete="tel"
        />
        <Input
          label="Şehir (isteğe bağlı)"
          placeholder="İstanbul, Türkiye"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
      </div>
      <Input
        label="LinkedIn (isteğe bağlı)"
        placeholder="https://linkedin.com/in/..."
        value={form.linkedin}
        onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
      />
      <Input
        label="GitHub (isteğe bağlı)"
        placeholder="https://github.com/..."
        value={form.github}
        onChange={(e) => setForm({ ...form, github: e.target.value })}
      />
      <Input
        label="Web Sitesi (isteğe bağlı)"
        placeholder="https://..."
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
      />

      <Button onClick={handleSubmit} loading={loading} className="w-full">
        Portföyü Oluştur ✨
      </Button>
    </div>
  );
}
