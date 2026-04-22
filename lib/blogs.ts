import { cache } from "react";

import { seedBlogs, type BlogPost } from "@/lib/data";
import { isMongoConfigured, connectMongo } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";

export type BlogSummary = Omit<BlogPost, "content">;

function normalizeBlog(doc: any): BlogPost {
  return {
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    content: doc.content,
    tags: doc.tags || [],
    author: doc.author || "Lumetech Editorial",
    publishedAt: new Date(doc.publishedAt || doc.createdAt || Date.now()).toISOString(),
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
    coverImage: doc.coverImage || "/images/hero-platform.png"
  };
}

function normalizeBlogSummary(doc: any): BlogSummary {
  return {
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    tags: doc.tags || [],
    author: doc.author || "Lumetech Editorial",
    publishedAt: new Date(doc.publishedAt || doc.createdAt || Date.now()).toISOString(),
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
    coverImage: doc.coverImage || "/images/hero-platform.png"
  };
}

function toBlogSummary(blog: BlogPost): BlogSummary {
  return {
    title: blog.title,
    slug: blog.slug,
    excerpt: blog.excerpt,
    tags: blog.tags,
    author: blog.author,
    publishedAt: blog.publishedAt,
    seoTitle: blog.seoTitle,
    seoDescription: blog.seoDescription,
    coverImage: blog.coverImage
  };
}

function sortByPublishedAt<T extends { publishedAt: string }>(blogs: T[]) {
  return blogs.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export const getBlogSummaries = cache(async (): Promise<BlogSummary[]> => {
  if (!isMongoConfigured()) {
    return sortByPublishedAt(seedBlogs.map(toBlogSummary));
  }

  try {
    await connectMongo();
    const docs = await Blog.find({ isPublished: true })
      .select("title slug excerpt tags author publishedAt seoTitle seoDescription coverImage createdAt")
      .sort({ publishedAt: -1 })
      .lean();

    const dbBlogs = docs.map(normalizeBlogSummary);
    const seedOnly = seedBlogs
      .filter((seed) => !dbBlogs.some((blog) => blog.slug === seed.slug))
      .map(toBlogSummary);

    return sortByPublishedAt([...dbBlogs, ...seedOnly]);
  } catch {
    return sortByPublishedAt(seedBlogs.map(toBlogSummary));
  }
});

export const getAllBlogs = cache(async (): Promise<BlogPost[]> => {
  if (!isMongoConfigured()) {
    return sortByPublishedAt([...seedBlogs]);
  }

  try {
    await connectMongo();
    const docs = await Blog.find({ isPublished: true })
      .select("title slug excerpt content tags author publishedAt seoTitle seoDescription coverImage createdAt")
      .sort({ publishedAt: -1 })
      .lean();
    const dbBlogs = docs.map(normalizeBlog);
    const seedOnly = seedBlogs.filter(
      (seed) => !dbBlogs.some((blog) => blog.slug === seed.slug)
    );
    return sortByPublishedAt([...dbBlogs, ...seedOnly]);
  } catch {
    return sortByPublishedAt([...seedBlogs]);
  }
});

export const getBlogBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const seed = seedBlogs.find((blog) => blog.slug === slug);

  if (!isMongoConfigured()) {
    return seed || null;
  }

  try {
    await connectMongo();
    const doc = await Blog.findOne({ slug, isPublished: true }).lean();
    return doc ? normalizeBlog(doc) : seed || null;
  } catch {
    return seed || null;
  }
});
