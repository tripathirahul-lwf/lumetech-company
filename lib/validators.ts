import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().email("Enter a valid email address").max(120),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  service: z.string().max(80).optional().default("General inquiry")
});

export const blogSchema = z.object({
  title: z.string().min(6).max(140),
  slug: z.string().min(4).max(160).optional(),
  excerpt: z.string().min(20).max(260),
  content: z.string().min(100),
  tags: z.array(z.string().min(2).max(40)).default([]),
  author: z.string().min(2).max(80).default("Lumetech Editorial"),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
  coverImage: z.string().optional()
});
