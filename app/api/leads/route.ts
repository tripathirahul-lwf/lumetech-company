import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";
import { leadSchema } from "@/lib/validators";
import { Lead } from "@/models/Lead";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message || "Invalid lead" }, { status: 400 });
    }

    await connectMongo();
    const lead = await Lead.create(parsed.data);

    return NextResponse.json({ ok: true, id: lead._id }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error && error.message.includes("MONGODB_URI")
        ? "Contact storage is not configured. Add MONGODB_URI to enable lead capture."
        : "Unable to submit lead right now.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ leads: [] });
  }

  await connectMongo();
  const leads = await Lead.find({}).sort({ createdAt: -1 }).limit(50).lean();

  return NextResponse.json({ leads });
}
