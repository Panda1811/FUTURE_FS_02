import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LeadCreateSchema } from "@/lib/validators/lead";

// Public endpoint for website contact forms
export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = LeadCreateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.issues }, { status: 400 });
  }

  const lead = await prisma.lead.create({ data: parsed.data });
  return NextResponse.json({ lead }, { status: 201 });
}

