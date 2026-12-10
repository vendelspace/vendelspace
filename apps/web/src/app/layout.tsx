import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vendel Space — AI agents on a VPS, ready to go",
  description: "Skip the server setup. Get a VPS with your AI agent pre-configured.",
  metadataBase: new URL("https://vendel.space"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
