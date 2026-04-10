"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error ?? "Request failed");
  return data as T;
}

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const [quickName, setQuickName] = React.useState("");
  const [quickEmail, setQuickEmail] = React.useState("");
  const [quickSource, setQuickSource] = React.useState("Website");
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isK = e.key.toLowerCase() === "k";
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      setError(null);
    }
  }, [open]);

  async function quickAdd() {
    setSaving(true);
    setError(null);
    try {
      await api("/api/leads", {
        method: "POST",
        body: JSON.stringify({
          name: quickName,
          email: quickEmail,
          source: quickSource,
          status: "NEW"
        })
      });
      setOpen(false);
      router.push("/leads");
      router.refresh();
      setQuickName("");
      setQuickEmail("");
      setQuickSource("Website");
    } catch (e: any) {
      setError(e?.message ?? "Quick add failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#222] bg-surface-1 shadow-glow"
          >
            <div className="border-b border-[#222] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-white/90">Command Palette</div>
                <div className="text-xs text-white/45">Cmd/Ctrl + K</div>
              </div>
              <div className="mt-3">
                <Command className="w-full">
                  <Command.Input
                    value={query}
                    onValueChange={setQuery}
                    placeholder="Type a command… (clients, new client, dashboard)"
                    className="h-10 w-full rounded-xl border border-[#222] bg-surface-2 px-3 text-sm text-white/90 outline-none placeholder:text-white/35 focus:border-indigoGlow/70"
                  />
                  <Command.List className="mt-3 max-h-64 overflow-auto">
                    <Command.Group heading="Navigation" className="text-xs text-white/45">
                      <Command.Item
                        value="dashboard"
                        onSelect={() => {
                          setOpen(false);
                          router.push("/");
                        }}
                        className="cursor-pointer rounded-xl px-3 py-2 text-sm text-white/80 aria-selected:bg-surface-2"
                      >
                        Go to Dashboard
                      </Command.Item>
                      <Command.Item
                      value="leads"
                        onSelect={() => {
                          setOpen(false);
                        router.push("/leads");
                        }}
                        className="cursor-pointer rounded-xl px-3 py-2 text-sm text-white/80 aria-selected:bg-surface-2"
                      >
                      Go to Leads
                      </Command.Item>
                      <Command.Item
                      value="new lead"
                        onSelect={() => {
                          setQuery("");
                          const el = document.getElementById("quick-add-anchor");
                          el?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="cursor-pointer rounded-xl px-3 py-2 text-sm text-white/80 aria-selected:bg-surface-2"
                      >
                      Quick Add: New Lead
                      </Command.Item>
                    </Command.Group>
                  </Command.List>
                </Command>
              </div>
            </div>

            <div id="quick-add-anchor" className="p-4">
              <div className="text-xs font-medium tracking-[0.22em] text-white/45">QUICK ADD</div>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Input value={quickName} onChange={(e) => setQuickName(e.target.value)} placeholder="Lead name" />
                </div>
                <Input value={quickEmail} onChange={(e) => setQuickEmail(e.target.value)} placeholder="Email" />
                <Input value={quickSource} onChange={(e) => setQuickSource(e.target.value)} placeholder="Source (Website, Referral…)" />
              </div>

              {error ? (
                <div className="mt-3 rounded-xl border border-[#3a1b22] bg-[#1a0f14] p-3 text-sm text-[#ffd7df]">
                  {error}
                </div>
              ) : null}

              <div className="mt-4 flex items-center justify-end gap-3">
                <Button variant="ghost" onClick={() => setOpen(false)} disabled={saving}>
                  Cancel
                </Button>
                <Button onClick={quickAdd} disabled={saving}>
                  {saving ? "Adding…" : "Add Lead"}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

