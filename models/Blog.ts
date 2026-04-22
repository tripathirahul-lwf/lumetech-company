import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    author: { type: String, default: "Lumetech Editorial", trim: true },
    seoTitle: { type: String, trim: true },
    seoDescription: { type: String, trim: true },
    coverImage: { type: String, trim: true },
    publishedAt: { type: Date, default: Date.now },
    isPublished: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export type BlogDocument = InferSchemaType<typeof blogSchema>;

export const Blog: Model<BlogDocument> =
  mongoose.models.Blog || mongoose.model<BlogDocument>("Blog", blogSchema);
