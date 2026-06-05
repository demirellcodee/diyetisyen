"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { formatDate } from "@/lib/utils";
import { Calendar, ArrowRight } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  created_at: string;
}

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then(setPosts);
  }, []);

  const categories = ["all", ...new Set(posts.map((p) => p.category))];
  const filtered =
    filter === "all" ? posts : posts.filter((p) => p.category === filter);

  return (
    <section id="blog" className="relative py-24 bg-beige/30 dark:bg-dark-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-sage">
            Blog
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl">
            Beslenme & Sağlık Yazıları
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-sage text-white shadow-lg shadow-sage/30"
                  : "bg-white text-forest/70 hover:bg-sage/10 dark:bg-dark-card dark:text-cream/70"
              }`}
            >
              {cat === "all" ? "Tümü" : cat}
            </button>
          ))}
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 0.1}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 dark:bg-dark-card"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-sage/90 px-3 py-1 text-xs font-medium text-white">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-forest/50 dark:text-cream/40">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.created_at)}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-forest dark:text-cream group-hover:text-sage transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-forest/70 dark:text-cream/60 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sage group-hover:gap-2 transition-all">
                    Devamını Oku <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
