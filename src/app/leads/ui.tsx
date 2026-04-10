"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { StatusBadge } from "@/components/clients/StatusBadge";

type LeadStatus = "NEW" | "CONTACTED" | "CONVERTED";

type LeadNote = { id: string; content: string; createdAt: string };

type Lead = {
  id: string;
  name: string;
  email: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
  notes: LeadNote[];
};

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error ?? "Request failed");
  return data as T;
}

export default function LeadsView() {
  const [q, setQ] = React.useState("");
  const dq = useDebouncedValue(q, 250);
  const [status, setStatus] = React.useState<"" | LeadStatus>("");

  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [drawerLead, setDrawerLead] = React.useState<Lead | null>(null);
  const [note, setNote] = React.useState("");
  const [savingNote, setSavingNote] = React.useState(false);

  const [createOpen, setCreateOpen] = React.useState(false);
  const [savingLead, setSavingLead] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [source, setSource] = React.useState("Website");

  const refresh = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (dq.trim()) params.set("q", dq.trim());
      if (status) params.set("status", status);
      const qs = params.toString() ? `?${params.toString()}` : "";
      const data = await api<{ leads: Lead[] }>(`/api/leads${qs}`, { cache: "no-store" });
      setLeads(data.leads);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, [dq, status]);

  React.useEffect(() => {
    void refresh();
  }, [refresh]);

  async function updateStatus(id: string, next: LeadStatus) {
    setError(null);
    try {
      await api(`/api/leads/${id}`, { method: "PUT", body: JSON.stringify({ status: next }) });
      await refresh();
    } catch (e: any) {
      setError(e?.message ?? "Status update failed");
    }
  }

  async function addNote() {
    if (!drawerLead) return;
    setSavingNote(true);
    setError(null);
    try {
      await api(`/api/leads/${drawerLead.id}/notes`, { method: "POST", body: JSON.stringify({ content: note }) });
      setNote("");
      const data = await api<{ leads: Lead[] }>(`/api/leads?q=${encodeURIComponent(drawerLead.email)}`, {
        cache: "no-store"
      });
      const updated = data.leads.find((l) => l.id === drawerLead.id) ?? null;
      setDrawerLead(updated);
      await refresh();
    } catch (e: any) {
      setError(e?.message ?? "Add note failed");
    } finally {
      setSavingNote(false);
    }
  }

  async function createLead() {
    setSavingLead(true);
    setError(null);
    try {
      await api("/api/leads", {
        method: "POST",
        body: JSON.stringify({ name, email, source, status: "NEW" })
      });
      setCreateOpen(false);
      setName("");
      setEmail("");
      setSource("Website");
      await refresh();
    } catch (e: any) {
      setError(e?.message ?? "Create lead failed");
    } finally {
      setSavingLead(false);
    }
  }

  async function removeLead(id: string) {
    if (!confirm("Delete this lead?")) return;
    setError(null);
    try {
      await api(`/api/leads/${id}`, { method: "DELETE" });
      await refresh();
    } catch (e: any) {
      setError(e?.message ?? "Delete failed");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-3 sm:max-w-3xl sm:flex-row">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, source…" />
          <select
            className="h-10 w-full rounded-xl border border-[#222] bg-surface-1 px-3 text-sm text-white/90 outline-none focus:border-indigoGlow/70 sm:max-w-xs"
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
          >
            <option value="">All statuses</option>
            <option value="NEW">New</option>
            <option value="CONTACTED">Contacted</option>
            <option value="CONVERTED">Converted</option>
          </select>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => (setQ(""), setStatus(""))}>
            Reset
          </Button>
          <Button onClick={() => setCreateOpen(true)}>New Lead</Button>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-[#3a1b22] bg-[#1a0f14] p-4 text-sm text-[#ffd7df]">{error}</div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-[#222] bg-surface-1">
        <div className="grid grid-cols-12 border-b border-[#222] bg-surface-2 px-4 py-3 text-xs font-medium text-white/55">
          <div className="col-span-3">Lead</div>
          <div className="col-span-3">Email</div>
          <div className="col-span-2">Source</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="divide-y divide-[#222]">
          {loading ? (
            <div className="px-4 py-6 text-sm text-white/55">Loading…</div>
          ) : leads.length === 0 ? (
            <div className="px-4 py-6 text-sm text-white/55">No leads found.</div>
          ) : (
            <AnimatePresence initial={false}>
              {leads.map((l) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="group grid grid-cols-12 items-center px-4 py-3 text-sm"
                >
                  <div className="col-span-3">
                    <div className="font-medium text-white/90">{l.name}</div>
                    <div className="text-xs text-white/45">{l.notes?.[0]?.content ? "Has follow-up notes" : "—"}</div>
                  </div>
                  <div className="col-span-3 text-white/75">{l.email}</div>
                  <div className="col-span-2 text-white/75">{l.source}</div>
                  <div className="col-span-2 text-white/55">{new Date(l.createdAt).toLocaleDateString()}</div>
                  <div className="col-span-2 flex items-center justify-end gap-2">
                    <div className="hidden items-center gap-2 opacity-0 transition group-hover:flex group-hover:opacity-100">
                      <Button variant="ghost" onClick={() => setDrawerLead(l)}>
                        Notes
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() =>
                          updateStatus(
                            l.id,
                            l.status === "NEW" ? "CONTACTED" : l.status === "CONTACTED" ? "CONVERTED" : "CONVERTED"
                          )
                        }
                      >
                        Next
                      </Button>
                      <Button variant="danger" onClick={() => removeLead(l.id)}>
                        Delete
                      </Button>
                    </div>
                    <div className="group-hover:hidden">
                      <StatusBadge status={l.status} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      <AnimatePresence>
        {drawerLead ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70" onClick={() => setDrawerLead(null)} />
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#222] bg-surface-1 p-5 shadow-glow"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white/90">{drawerLead.name}</div>
                  <div className="mt-1 text-xs text-white/55">{drawerLead.email}</div>
                </div>
                <Button variant="ghost" onClick={() => setDrawerLead(null)}>
                  Close
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#222] bg-surface-2 p-3">
                <div className="text-xs text-white/55">Status</div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={drawerLead.status} />
                  <select
                    className="h-9 rounded-xl border border-[#222] bg-surface-1 px-2 text-sm text-white/90 outline-none"
                    value={drawerLead.status}
                    onChange={(e) => updateStatus(drawerLead.id, e.target.value as LeadStatus)}
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="CONVERTED">Converted</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-medium tracking-[0.22em] text-white/45">FOLLOW-UP NOTES</div>
                <div className="mt-2 space-y-2">
                  {(drawerLead.notes ?? []).length === 0 ? (
                    <div className="rounded-xl border border-[#222] bg-surface-2 p-3 text-sm text-white/55">
                      No notes yet.
                    </div>
                  ) : (
                    drawerLead.notes.map((n) => (
                      <div key={n.id} className="rounded-xl border border-[#222] bg-surface-2 p-3">
                        <div className="text-xs text-white/45">{new Date(n.createdAt).toLocaleString()}</div>
                        <div className="mt-1 text-sm text-white/80">{n.content}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a follow-up note…"
                  className="min-h-24 w-full rounded-2xl border border-[#222] bg-surface-1 p-3 text-sm text-white/90 outline-none placeholder:text-white/35 focus:border-indigoGlow/70"
                />
                <div className="flex justify-end">
                  <Button onClick={addNote} disabled={savingNote || !note.trim()}>
                    {savingNote ? "Saving…" : "Add Note"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {createOpen ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70" onClick={() => (savingLead ? null : setCreateOpen(false))} />
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#222] bg-surface-1 p-5 shadow-glow"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-white/90">New Lead</div>
                  <div className="mt-1 text-xs text-white/55">Add leads manually from the admin panel.</div>
                </div>
                <Button variant="ghost" onClick={() => setCreateOpen(false)} disabled={savingLead}>
                  Close
                </Button>
              </div>
              <div className="grid gap-3">
                <div className="grid gap-1.5">
                  <div className="text-xs text-white/55">Name</div>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
                </div>
                <div className="grid gap-1.5">
                  <div className="text-xs text-white/55">Email</div>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
                </div>
                <div className="grid gap-1.5">
                  <div className="text-xs text-white/55">Source</div>
                  <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="Website / Instagram / Referral" />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setCreateOpen(false)} disabled={savingLead}>
                  Cancel
                </Button>
                <Button onClick={createLead} disabled={savingLead}>
                  {savingLead ? "Creating…" : "Create"}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

