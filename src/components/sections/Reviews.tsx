"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { formatDate } from "@/lib/utils";
import { Star, Send, Pencil, Trash2, X, Check } from "lucide-react";

interface Review {
  id: number;
  name: string;
  content: string;
  avatar: string;
  created_at: string;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ name: "", email: "", content: "", avatar: "" });
  const [editToken, setEditToken] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadReviews = () => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then(setReviews);
  };

  useEffect(() => {
    loadReviews();
    const token = localStorage.getItem("review_edit_token");
    if (token) setEditToken(token);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("review_edit_token", data.editToken);
      setEditToken(data.editToken);
      setForm({ name: "", email: "", content: "", avatar: "" });
      setMessage(data.message);
    } else {
      setMessage(data.error);
    }
    setSubmitting(false);
  };

  const handleEdit = async (id: number) => {
    const res = await fetch(`/api/reviews/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editContent, editToken }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    setEditingId(null);
    loadReviews();
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/reviews/${id}?token=${editToken}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessage("Yorum silindi");
      loadReviews();
    }
  };

  return (
    <section id="yorumlar" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-sage/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Yorumlar
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Danışanlarımız Ne Diyor?
          </h2>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {reviews.map((review, i) => (
            <AnimatedSection key={review.id} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:bg-dark-card">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={
                        review.avatar ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=7BAE7F&color=fff`
                      }
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-forest dark:text-cream">
                      {review.name}
                    </p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="h-3.5 w-3.5 fill-sage text-sage"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {editingId === review.id ? (
                  <div className="mt-4">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full rounded-xl border border-sage/20 p-3 text-sm dark:bg-dark-bg"
                      rows={3}
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => handleEdit(review.id)}
                        className="flex items-center gap-1 rounded-lg bg-sage px-3 py-1.5 text-xs text-white"
                      >
                        <Check className="h-3 w-3" /> Kaydet
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="flex items-center gap-1 rounded-lg bg-gray-200 px-3 py-1.5 text-xs dark:bg-dark-bg"
                      >
                        <X className="h-3 w-3" /> İptal
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-forest/70 dark:text-cream/60">
                    &ldquo;{review.content}&rdquo;
                  </p>
                )}
                <p className="mt-3 text-xs text-forest/40 dark:text-cream/30">
                  {formatDate(review.created_at)}
                </p>
                {editToken && (
                  <div className="mt-3 flex gap-2 border-t border-sage/10 pt-3">
                    <button
                      onClick={() => {
                        setEditingId(review.id);
                        setEditContent(review.content);
                      }}
                      className="flex items-center gap-1 text-xs text-sage hover:underline"
                    >
                      <Pencil className="h-3 w-3" /> Düzenle
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="flex items-center gap-1 text-xs text-red-500 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Sil
                    </button>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Review Form */}
        <AnimatedSection delay={0.2}>
          <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-lg dark:bg-dark-card">
            <h3 className="font-display text-xl font-semibold text-forest dark:text-cream">
              Yorum Bırakın
            </h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Adınız *"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg dark:border-sage/10"
              />
              <input
                type="email"
                placeholder="E-posta (opsiyonel)"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg dark:border-sage/10"
              />
              <input
                type="url"
                placeholder="Profil fotoğrafı URL (opsiyonel)"
                value={form.avatar}
                onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg dark:border-sage/10"
              />
              <textarea
                placeholder="Yorumunuz *"
                required
                rows={4}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full rounded-xl border border-sage/20 bg-cream/50 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg dark:border-sage/10"
              />
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sage py-3.5 text-sm font-semibold text-white transition-all hover:bg-sage-dark disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Gönderiliyor..." : "Yorum Gönder"}
              </button>
            </form>
            {message && (
              <p className="mt-4 text-center text-sm text-sage">{message}</p>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
