"use client";

import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Ad soyad gerekli";
    if (!form.phone.trim() || form.phone.length < 10)
      newErrors.phone = "Geçerli telefon girin";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Geçerli e-posta girin";
    if (!form.message.trim()) newErrors.message = "Mesaj gerekli";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setSuccess(true);
      setForm({ name: "", phone: "", email: "", message: "" });
    } else {
      setErrors({ form: data.error });
    }
    setSubmitting(false);
  };

  return (
    <section id="iletisim" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sage/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            İletişim
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Bize Ulaşın
          </h2>
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-2">
          <AnimatedSection delay={0.1}>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Adres", value: "Atatürk Bulvarı No:42, Çankaya, Ankara" },
                { icon: Phone, label: "Telefon", value: "+90 (312) 555 12 34" },
                { icon: Mail, label: "E-posta", value: "info@aylinyilmaz.com" },
                { icon: Clock, label: "Çalışma Saatleri", value: "Pzt-Cmt: 09:00 - 18:00" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest dark:text-cream">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-forest/70 dark:text-cream/60">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

              <div className="overflow-hidden rounded-3xl shadow-lg">
                <iframe
                  title="Konum"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.0!2d32.8597!3d39.9208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU1JzE0LjkiTiAzMsKwNTEnMzQuOSJF!5e0!3m2!1str!2str!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white p-8 shadow-lg dark:bg-dark-card"
            >
              <h3 className="font-display text-xl font-semibold text-forest dark:text-cream">
                Mesaj Gönderin
              </h3>

              {[
                { key: "name", type: "text", placeholder: "Ad Soyad *" },
                { key: "phone", type: "tel", placeholder: "Telefon *" },
                { key: "email", type: "email", placeholder: "E-posta *" },
              ].map((field) => (
                <div key={field.key} className="mt-4">
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) =>
                      setForm({ ...form, [field.key]: e.target.value })
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors dark:bg-dark-bg ${
                      errors[field.key]
                        ? "border-red-400"
                        : "border-sage/20 focus:border-sage"
                    }`}
                  />
                  {errors[field.key] && (
                    <p className="mt-1 text-xs text-red-500">{errors[field.key]}</p>
                  )}
                </div>
              ))}

              <div className="mt-4">
                <textarea
                  placeholder="Mesajınız *"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors dark:bg-dark-bg ${
                    errors.message
                      ? "border-red-400"
                      : "border-sage/20 focus:border-sage"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {errors.form && (
                <p className="mt-2 text-sm text-red-500">{errors.form}</p>
              )}
              {success && (
                <p className="mt-2 text-sm text-sage">
                  Mesajınız başarıyla gönderildi!
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-sage py-3.5 text-sm font-semibold text-white transition-all hover:bg-sage-dark disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Gönderiliyor..." : "Gönder"}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
