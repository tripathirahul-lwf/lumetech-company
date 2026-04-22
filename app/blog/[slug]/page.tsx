import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getBlogBySlug, getBlogSummaries } from "@/lib/blogs";
import { absoluteUrl, formatDate } from "@/lib/utils";

export const revalidate = 3600;

type BlogDetailProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const blogs = await getBlogSummaries();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const blog = await getBlogBySlug(params.slug);

  if (!blog) {
    return {};
  }

  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoDescription || blog.excerpt,
    alternates: {
      canonical: absoluteUrl(`/blog/${blog.slug}`)
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: absoluteUrl(`/blog/${blog.slug}`),
      images: [blog.coverImage || "/images/hero-platform.png"],
      type: "article",
      publishedTime: blog.publishedAt,
      authors: [blog.author]
    }
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const blog = await getBlogBySlug(params.slug);

  if (!blog) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    datePublished: blog.publishedAt,
    author: {
      "@type": "Organization",
      name: blog.author
    },
    image: absoluteUrl(blog.coverImage || "/images/hero-platform.png")
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article>
        <section className="bg-mesh-light py-16">
          <div className="container max-w-4xl">
            <div className="mb-5 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="bg-background/70">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {blog.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{blog.excerpt}</p>
            <p className="mt-5 text-sm text-muted-foreground">
              {blog.author} &middot; {formatDate(blog.publishedAt)}
            </p>
          </div>
        </section>

        <section className="py-10">
          <div className="container max-w-4xl">
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-lg border shadow-soft">
              <Image
                src={blog.coverImage || "/images/hero-platform.png"}
                alt={blog.title}
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="prose-agency">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{blog.content}</ReactMarkdown>
            </div>
            <div className="mt-12 rounded-lg border bg-card p-6">
              <h2 className="text-2xl font-semibold tracking-tight">Need this thinking applied to your product?</h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                Lumetech can help you plan, design, and build a high-converting SaaS website,
                mobile app, or full-stack product.
              </p>
              <Button asChild className="mt-5">
                <Link href="/contact">Book Free Consultation</Link>
              </Button>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
