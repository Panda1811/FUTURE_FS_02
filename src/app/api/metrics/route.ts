import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export async function GET() {
  const total = await prisma.lead.count();
  const converted = await prisma.lead.count({ where: { status: "CONVERTED" } });
  const contacted = await prisma.lead.count({ where: { status: "CONTACTED" } });

  const now = new Date();
  const today = startOfDay(now);
  const last12 = Array.from({ length: 12 }).map((_, idx) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (11 - idx));
    return d;
  });

  const createdInRange = await prisma.lead.findMany({
    where: { createdAt: { gte: last12[0] } },
    select: { createdAt: true }
  });

  const byDay = new Map<string, number>();
  for (const d of last12) byDay.set(d.toISOString().slice(0, 10), 0);
  for (const c of createdInRange) {
    const key = startOfDay(c.createdAt).toISOString().slice(0, 10);
    byDay.set(key, (byDay.get(key) ?? 0) + 1);
  }

  const growth = Array.from(byDay.entries()).map(([date, clients]) => ({ date, clients }));

  return NextResponse.json({
    stats: {
      total,
      contacted,
      converted
    },
    growth
  });
}

