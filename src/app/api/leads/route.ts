import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LeadCreateSchema } from "@/lib/validators/lead";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") ?? "").trim();
  const statusRaw = (searchParams.get("status") ?? "").trim().toUpperCase();
  const status =
    statusRaw === "NEW" || statusRaw === "CONTACTED" || statusRaw === "CONVERTED" ? statusRaw : "";

  const where =
    q.length === 0 && status.length === 0
      ? undefined
      : {
          AND: [
            q.length
              ? {
                  OR: [
                    { name: { contains: q } },
                    { email: { contains: q } },
                    { source: { contains: q } }
                  ]
                }
              : {},
            status.length ? { status: status as any } : {}
          ]
        };

  const leads = await prisma.lead.findMany({
    where,
    include: { notes: { orderBy: { createdAt: "desc" }, take: 3 } },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ leads });
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = LeadCreateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.issues }, { status: 400 });
  }
  const lead = await prisma.lead.create({ data: parsed.data });
  return NextResponse.json({ lead }, { status: 201 });
}

