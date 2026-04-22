import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getBlogSummaries } from "@/lib/blogs";
import { formatDate } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "SEO insights from Lumetech on web development, mobile app development, SaaS product strategy, and conversion-focused design."
};

export default async function BlogPage() {
  const blogs = await getBlogSummaries();

  return (
    <>
      <section className="bg-mesh-light py-20">
        <div className="container max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Blog</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Practical growth notes for SaaS, web, and mobile product teams.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Keyword-rich guides built to support organic traffic and help buyers choose the right development partner.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <Link href={`/blog/${blog.slug}`} key={blog.slug} className="group block h-full">
              <Card className="glass h-full overflow-hidden transition-all group-hover:-translate-y-1 group-hover:shadow-glow">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={blog.coverImage || "/images/hero-platform.png"}
                    alt={blog.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <CardTitle>{blog.title}</CardTitle>
                  <CardDescription>{blog.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="flex items-center justify-between text-sm font-semibold text-primary">
                    {formatDate(blog.publishedAt)}
                    <ArrowRight className="h-4 w-4" />
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
