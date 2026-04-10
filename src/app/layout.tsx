import type { Metadata } from "next";
import "./globals.css";
import { CommandMenu } from "@/components/CommandMenu";

export const metadata: Metadata = {
  title: "Client Relations Hub",
  description: "Next-gen client relations dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-dvh bg-surface-0 text-white">
        <div className="pointer-events-none fixed inset-0 bg-animated-grid opacity-70" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-10">{children}</div>
        <CommandMenu />
      </body>
    </html>
  );
}

