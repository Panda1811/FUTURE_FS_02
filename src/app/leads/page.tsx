import Link from "next/link";
import LeadsView from "./ui";

export default function LeadsPage() {
  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.24em] text-white/50">LEAD MANAGEMENT</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Leads</h1>
          <p className="mt-1 text-sm text-white/65">Track status, add follow-ups, and convert leads.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-[#222] bg-surface-1 px-4 py-2 text-sm font-medium text-white/90 transition hover:shadow-glow"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <LeadsView />
    </main>
  );
}

