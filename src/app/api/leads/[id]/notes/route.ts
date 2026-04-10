import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LeadNoteCreateSchema } from "@/lib/validators/lead";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const json = await req.json().catch(() => null);
  const parsed = LeadNoteCreateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.issues }, { status: 400 });
  }

  const note = await prisma.leadNote.create({
    data: { leadId: id, content: parsed.data.content }
  });
  return NextResponse.json({ note }, { status: 201 });
}

