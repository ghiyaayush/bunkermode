import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Starknet Ecosystem Portfolio",
  description: "Active projects building on Starknet — DeFi, Gaming, RWA, AI, Privacy & Infrastructure",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-starknet-bg text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
