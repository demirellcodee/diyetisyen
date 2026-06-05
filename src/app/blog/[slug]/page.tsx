import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb, type BlogPost } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import Footer from "@/components/sections/Footer";

export const runtime = "nodejs";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const db = getDb();
  const post = db
    .prepare("SELECT title, excerpt FROM blog_posts WHERE slug = ?")
    .get(slug) as { title: string; excerpt: string } | undefined;

  if (!post) return { title: "Yazı Bulunamadı" };

  return {
    title: `${post.title} | ${siteConfig.name} Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export async function generateStaticParams() {
  const db = getDb();
  const posts = db.prepare("SELECT slug FROM blog_posts").all() as {
    slug: string;
  }[];
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const db = getDb();
  const post = db
    .prepare("SELECT * FROM blog_posts WHERE slug = ?")
    .get(slug) as BlogPost | undefined;

  if (!post) notFound();

  return (
    <>
      <article className="min-h-screen bg-cream dark:bg-dark-bg">
        <div className="relative h-[50vh] min-h-[400px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/50 to-transparent dark:from-dark-bg dark:via-dark-bg/50" />
        </div>

        <div className="mx-auto max-w-3xl px-6 -mt-32 relative z-10 pb-20">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-sage hover:underline mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Blog&apos;a Dön
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/10 px-4 py-1.5 text-xs font-semibold text-sage">
            <Tag className="h-3 w-3" />
            {post.category}
          </span>

          <h1 className="mt-4 font-display text-3xl font-bold text-forest dark:text-cream sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-sm text-forest/50 dark:text-cream/40">
            <Calendar className="h-4 w-4" />
            {formatDate(post.created_at)}
          </div>

          <div
            className="prose-blog mt-10 text-base"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
      <Footer />
    </>
  );
}
