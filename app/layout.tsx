import type { Metadata } from "next";
import { Creepster, Inter } from "next/font/google";
import "./globals.css";

// Spooky display font for headings
const creepster = Creepster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-creepster",
  display: "swap",
});

// Clean sans-serif for body text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ghosted Deals — Haunted CRM",
  description:
    "When a deal goes dark, bury it in the graveyard — then bring it back from the dead.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${creepster.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
