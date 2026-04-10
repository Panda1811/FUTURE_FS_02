"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Login failed");
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="space-y-1.5">
        <div className="text-xs text-white/55">Email</div>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" />
      </div>
      <div className="space-y-1.5">
        <div className="text-xs text-white/55">Password</div>
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          type="password"
        />
      </div>
      {error ? (
        <div className="rounded-xl border border-[#3a1b22] bg-[#1a0f14] p-3 text-sm text-[#ffd7df]">
          {error}
        </div>
      ) : null}
      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </div>
      <p className="text-xs text-white/45">
        Set <span className="text-white/70">ADMIN_EMAIL</span>, <span className="text-white/70">ADMIN_PASSWORD</span>,
        and <span className="text-white/70">AUTH_SECRET</span> in <span className="text-white/70">.env</span>.
      </p>
    </form>
  );
}

