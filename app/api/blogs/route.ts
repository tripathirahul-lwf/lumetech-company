import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { getBlogSummaries } from "@/lib/blogs";
import { authOptions } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";
import { slugify } from "@/lib/utils";
import { blogSchema } from "@/lib/validators";
import { Blog } from "@/models/Blog";

export const dynamic = "force-dynamic";

export async function GET() {
  const blogs = await getBlogSummaries();
  return NextResponse.json({ blogs });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = blogSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message || "Invalid blog" }, { status: 400 });
    }

    await connectMongo();

    const slug = parsed.data.slug ? slugify(parsed.data.slug) : slugify(parsed.data.title);
    const blog = await Blog.create({
      ...parsed.data,
      slug,
      seoTitle: parsed.data.seoTitle || parsed.data.title,
      seoDescription: parsed.data.seoDescription || parsed.data.excerpt,
      coverImage: parsed.data.coverImage || "/images/hero-platform.png",
      publishedAt: new Date()
    });

    return NextResponse.json({ ok: true, blog }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error && error.message.includes("MONGODB_URI")
        ? "MONGODB_URI is required to create blog posts."
        : "Unable to create blog post.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
