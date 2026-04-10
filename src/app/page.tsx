import Link from "next/link";
import { BentoCard } from "@/components/bento/BentoCard";
import { GrowthChart } from "@/components/dashboard/GrowthChart";
import { prisma } from "@/lib/prisma";

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export default async function Page() {
  let total = 0;
  let newLeads = 0;
  let contacted = 0;
  let converted = 0;
  let thisMonth = 0;
  let growth: { date: string; clients: number }[] = [{ date: "—", clients: 0 }];

  try {
    total = await prisma.lead.count();
    newLeads = await prisma.lead.count({ where: { status: "NEW" } });
    contacted = await prisma.lead.count({ where: { status: "CONTACTED" } });
    converted = await prisma.lead.count({ where: { status: "CONVERTED" } });

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    thisMonth = await prisma.lead.count({ where: { createdAt: { gte: monthStart } } });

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
    growth = Array.from(byDay.entries()).map(([date, clients]) => ({ date, clients }));
  } catch {
    // If DATABASE_URL isn't configured yet, keep the UI functional with placeholders.
  }

  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.24em] text-white/50">NEXT-GEN CLIENT RELATIONS HUB</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-white/65">
            Minimal dark bento layout, crisp borders, and indigo glow accents.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/leads"
            className="rounded-xl border border-[#222] bg-surface-1 px-4 py-2 text-sm font-medium text-white/90 transition hover:shadow-glow"
          >
            Manage Leads
          </Link>
          <div className="rounded-xl border border-[#222] bg-surface-1 px-4 py-2 text-sm text-white/70">
            <span className="text-white/90">Cmd</span> + <span className="text-white/90">K</span> Quick Add
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <BentoCard title="Lead Stats" className="md:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#222] bg-surface-2 p-3">
              <div className="text-xs text-white/55">Total Leads</div>
              <div className="mt-1 text-xl font-semibold text-white">{total || "—"}</div>
            </div>
            <div className="rounded-xl border border-[#222] bg-surface-2 p-3">
              <div className="text-xs text-white/55">New</div>
              <div className="mt-1 text-xl font-semibold text-white">{newLeads || "—"}</div>
            </div>
            <div className="rounded-xl border border-[#222] bg-surface-2 p-3">
              <div className="text-xs text-white/55">Contacted</div>
              <div className="mt-1 text-xl font-semibold text-white">{contacted || "—"}</div>
            </div>
            <div className="rounded-xl border border-[#222] bg-surface-2 p-3">
              <div className="text-xs text-white/55">This Month</div>
              <div className="mt-1 text-xl font-semibold text-white">{thisMonth || "—"}</div>
            </div>
          </div>
        </BentoCard>

        <BentoCard title="Recent Activity" className="md:col-span-7">
          <div className="space-y-2">
            {[
              "Prepare onboarding for Acme Robotics",
              "Follow up: Indigo Labs contract renewal",
              "Draft proposal for Northwind Analytics"
            ].map((t) => (
              <div
                key={t}
                className="flex items-center justify-between rounded-xl border border-[#222] bg-surface-2 px-3 py-2"
              >
                <span className="text-white/75">{t}</span>
                <span className="text-xs text-white/45">just now</span>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard title="Industry Trends" className="md:col-span-8">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { k: "AI Ops", v: "+18%" },
              { k: "FinTech", v: "+9%" },
              { k: "Health", v: "+11%" }
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-[#222] bg-surface-2 p-3">
                <div className="text-xs text-white/55">{x.k}</div>
                <div className="mt-1 text-lg font-semibold text-white">{x.v}</div>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard title="Growth" className="md:col-span-4">
          <GrowthChart data={growth} />
          <p className="mt-2 text-xs text-white/55">New leads per day (last 12 days).</p>
        </BentoCard>
      </section>
    </main>
  );
}

