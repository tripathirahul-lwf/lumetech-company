import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const leadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
    service: { type: String, default: "General inquiry", trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new"
    }
  },
  { timestamps: true }
);

export type LeadDocument = InferSchemaType<typeof leadSchema>;

export const Lead: Model<LeadDocument> =
  mongoose.models.Lead || mongoose.model<LeadDocument>("Lead", leadSchema);
