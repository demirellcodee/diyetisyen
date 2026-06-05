"use client";

import { useEffect, useState } from "react";
import {
  Leaf,
  LogOut,
  FileText,
  MessageSquare,
  Calendar,
  Plus,
  Pencil,
  Trash2,
  Check,
  EyeOff,
  Eye,
} from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
}

interface Review {
  id: number;
  name: string;
  content: string;
  approved: number;
  hidden: number;
  created_at: string;
}

interface AppointmentItem {
  id: number;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  status: string;
  notes: string;
}

type Tab = "blog" | "reviews" | "appointments";

const emptyPost = {
  title: "",
  excerpt: "",
  content: "",
  category: "",
  image: "",
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<Tab>("blog");

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);

  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [postForm, setPostForm] = useState(emptyPost);
  const [showPostForm, setShowPostForm] = useState(false);

  useEffect(() => {
    fetch("/api/admin/verify")
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(d.authenticated);
        setChecking(false);
      });
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    loadData();
  }, [authenticated, tab]);

  const loadData = () => {
    if (tab === "blog") {
      fetch("/api/blog").then((r) => r.json()).then(setPosts);
    } else if (tab === "reviews") {
      fetch("/api/reviews").then((r) => r.json()).then(setReviews);
    } else {
      fetch("/api/appointments").then((r) => r.json()).then(setAppointments);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Hatalı şifre");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingPost ? "PUT" : "POST";
    const url = editingPost ? `/api/blog/${editingPost.id}` : "/api/blog";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postForm),
    });

    setShowPostForm(false);
    setEditingPost(null);
    setPostForm(emptyPost);
    loadData();
  };

  const deletePost = async (id: number) => {
    if (!confirm("Bu yazıyı silmek istediğinize emin misiniz?")) return;
    await fetch(`/api/blog/${id}`, { method: "DELETE" });
    loadData();
  };

  const updateReview = async (id: number, data: { approved?: boolean; hidden?: boolean }) => {
    await fetch(`/api/reviews/${id}/admin`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    loadData();
  };

  const deleteReview = async (id: number) => {
    if (!confirm("Bu yorumu silmek istediğinize emin misiniz?")) return;
    await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    loadData();
  };

  const updateAppointment = async (id: number, status: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadData();
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream dark:bg-dark-bg">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-sage border-t-transparent" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream dark:bg-dark-bg px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl dark:bg-dark-card"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Leaf className="h-8 w-8 text-sage" />
            <h1 className="font-display text-xl font-bold text-forest dark:text-cream">
              Admin Panel
            </h1>
          </div>
          <input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-sage/20 px-4 py-3 text-sm outline-none focus:border-sage dark:bg-dark-bg"
          />
          {loginError && (
            <p className="mt-2 text-sm text-red-500">{loginError}</p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-sage py-3 text-sm font-semibold text-white hover:bg-sage-dark"
          >
            Giriş Yap
          </button>
          <p className="mt-4 text-center text-xs text-forest/40 dark:text-cream/30">
            Varsayılan şifre: admin123
          </p>
        </form>
      </div>
    );
  }

  const tabs = [
    { id: "blog" as const, label: "Blog", icon: FileText },
    { id: "reviews" as const, label: "Yorumlar", icon: MessageSquare },
    { id: "appointments" as const, label: "Randevular", icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-cream dark:bg-dark-bg">
      <header className="border-b border-sage/10 bg-white dark:bg-dark-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-sage" />
            <h1 className="font-display text-lg font-bold text-forest dark:text-cream">
              Admin Panel
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm text-sage hover:underline">
              Siteye Dön
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm text-red-500 hover:underline"
            >
              <LogOut className="h-4 w-4" /> Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
                tab === t.id
                  ? "bg-sage text-white shadow-md"
                  : "bg-white text-forest/70 hover:bg-sage/10 dark:bg-dark-card dark:text-cream/70"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Blog Tab */}
        {tab === "blog" && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="font-display text-xl font-bold text-forest dark:text-cream">
                Blog Yazıları
              </h2>
              <button
                onClick={() => {
                  setShowPostForm(true);
                  setEditingPost(null);
                  setPostForm(emptyPost);
                }}
                className="flex items-center gap-2 rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Yeni Yazı
              </button>
            </div>

            {showPostForm && (
              <form
                onSubmit={savePost}
                className="mb-8 rounded-2xl bg-white p-6 shadow-sm dark:bg-dark-card space-y-4"
              >
                <input
                  placeholder="Başlık *"
                  required
                  value={postForm.title}
                  onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                  className="w-full rounded-xl border border-sage/20 px-4 py-2.5 text-sm dark:bg-dark-bg"
                />
                <input
                  placeholder="Kategori *"
                  required
                  value={postForm.category}
                  onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
                  className="w-full rounded-xl border border-sage/20 px-4 py-2.5 text-sm dark:bg-dark-bg"
                />
                <input
                  placeholder="Görsel URL"
                  value={postForm.image}
                  onChange={(e) => setPostForm({ ...postForm, image: e.target.value })}
                  className="w-full rounded-xl border border-sage/20 px-4 py-2.5 text-sm dark:bg-dark-bg"
                />
                <input
                  placeholder="Özet"
                  value={postForm.excerpt}
                  onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                  className="w-full rounded-xl border border-sage/20 px-4 py-2.5 text-sm dark:bg-dark-bg"
                />
                <textarea
                  placeholder="İçerik (HTML destekli) *"
                  required
                  rows={8}
                  value={postForm.content}
                  onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                  className="w-full rounded-xl border border-sage/20 px-4 py-2.5 text-sm dark:bg-dark-bg"
                />
                <div className="flex gap-2">
                  <button type="submit" className="rounded-xl bg-sage px-6 py-2 text-sm font-semibold text-white">
                    {editingPost ? "Güncelle" : "Kaydet"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPostForm(false)}
                    className="rounded-xl bg-gray-200 px-6 py-2 text-sm dark:bg-dark-bg"
                  >
                    İptal
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
                >
                  <div>
                    <h3 className="font-semibold text-forest dark:text-cream">{post.title}</h3>
                    <p className="text-xs text-forest/50 dark:text-cream/40">
                      {post.category} · /blog/{post.slug}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setPostForm({
                          title: post.title,
                          excerpt: post.excerpt,
                          content: post.content,
                          category: post.category,
                          image: post.image,
                        });
                        setShowPostForm(true);
                      }}
                      className="rounded-lg bg-sage/10 p-2 text-sage"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deletePost(post.id)}
                      className="rounded-lg bg-red-50 p-2 text-red-500 dark:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {tab === "reviews" && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-forest dark:text-cream mb-6">
              Yorum Yönetimi
            </h2>
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-forest dark:text-cream">{review.name}</p>
                    <p className="mt-1 text-sm text-forest/70 dark:text-cream/60">{review.content}</p>
                    <div className="mt-2 flex gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${review.approved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {review.approved ? "Onaylı" : "Bekliyor"}
                      </span>
                      {review.hidden ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">Gizli</span>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {!review.approved && (
                      <button
                        onClick={() => updateReview(review.id, { approved: true })}
                        className="rounded-lg bg-green-50 p-2 text-green-600"
                        title="Onayla"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => updateReview(review.id, { hidden: !review.hidden })}
                      className="rounded-lg bg-gray-50 p-2 text-gray-600 dark:bg-dark-bg"
                      title={review.hidden ? "Göster" : "Gizle"}
                    >
                      {review.hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => deleteReview(review.id)}
                      className="rounded-lg bg-red-50 p-2 text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Appointments Tab */}
        {tab === "appointments" && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-forest dark:text-cream mb-6">
              Randevu Yönetimi
            </h2>
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="rounded-2xl bg-white p-5 shadow-sm dark:bg-dark-card"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-forest dark:text-cream">{apt.name}</p>
                    <p className="text-sm text-forest/70 dark:text-cream/60">
                      {apt.phone} · {apt.email}
                    </p>
                    <p className="mt-1 text-sm font-medium text-sage">
                      {apt.date} — {apt.time}
                    </p>
                    {apt.notes && (
                      <p className="mt-1 text-xs text-forest/50">{apt.notes}</p>
                    )}
                    <span className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${
                      apt.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : apt.status === "cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {apt.status === "confirmed" ? "Onaylandı" : apt.status === "cancelled" ? "İptal" : "Bekliyor"}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {apt.status !== "confirmed" && (
                      <button
                        onClick={() => updateAppointment(apt.id, "confirmed")}
                        className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-600"
                      >
                        Onayla
                      </button>
                    )}
                    {apt.status !== "cancelled" && (
                      <button
                        onClick={() => updateAppointment(apt.id, "cancelled")}
                        className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-500"
                      >
                        İptal
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {appointments.length === 0 && (
              <p className="text-center text-forest/50 py-10">Henüz randevu yok.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
