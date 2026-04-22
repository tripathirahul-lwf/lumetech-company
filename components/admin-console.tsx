"use client";

import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Lead = {
  _id: string;
  name: string;
  email: string;
  service?: string;
  message: string;
  createdAt: string;
};

type Blog = {
  slug: string;
  title: string;
  excerpt: string;
};

export function AdminConsole() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [notice, setNotice] = useState("");

  async function loadData() {
    const [leadResponse, blogResponse] = await Promise.all([
      fetch("/api/leads"),
      fetch("/api/blogs")
    ]);

    if (leadResponse.ok) {
      const data = await leadResponse.json();
      setLeads(data.leads || []);
    }

    if (blogResponse.ok) {
      const data = await blogResponse.json();
      setBlogs(data.blogs || []);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function onCreateBlog(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: String(formData.get("title") || ""),
      excerpt: String(formData.get("excerpt") || ""),
      content: String(formData.get("content") || ""),
      tags: String(formData.get("tags") || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    };

    const response = await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    setNotice(response.ok ? "Blog post created." : data.error || "Unable to create blog post.");

    if (response.ok) {
      event.currentTarget.reset();
      loadData();
    }
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Admin panel</h1>
          <p className="mt-2 text-muted-foreground">Create SEO blog posts and review contact leads.</p>
        </div>
        <Button variant="secondary" onClick={() => signOut({ callbackUrl: "/admin" })}>
          Sign out
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card className="glass">
          <CardHeader>
            <CardTitle>New blog post</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onCreateBlog} className="grid gap-4">
              <Input name="title" placeholder="Title" required />
              <Input name="excerpt" placeholder="SEO excerpt" required />
              <Input name="tags" placeholder="Tags, comma separated" />
              <Textarea name="content" placeholder="Markdown content" className="min-h-[220px]" required />
              <Button type="submit">Publish post</Button>
              {notice ? <p className="text-sm text-muted-foreground">{notice}</p> : null}
            </form>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Leads</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {leads.length ? (
              leads.map((lead) => (
                <div key={lead._id} className="rounded-lg border bg-background/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-primary">{lead.email}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{lead.service}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{lead.message}</p>
                </div>
              ))
            ) : (
              <p className="rounded-lg border bg-background/70 p-4 text-sm text-muted-foreground">
                No leads found yet. Make sure `MONGODB_URI` is configured in production.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Published blogs</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {blogs.map((blog) => (
            <div key={blog.slug} className="rounded-lg border bg-background/70 p-4">
              <p className="font-medium">{blog.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{blog.excerpt}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
