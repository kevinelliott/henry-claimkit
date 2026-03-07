import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClaimKit — Small Claims Court Made Simple",
  description: "File your small claims case with confidence. State-specific guidance, demand letter generator, and deadline tracking. $9/mo, not $200 for a lawyer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
