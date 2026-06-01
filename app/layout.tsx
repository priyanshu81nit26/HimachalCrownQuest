import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Himachal Crown Quest",
  description:
    "A premium tri-domain championship across all 12 districts of Himachal Pradesh.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <script src="/interactions.js" defer />
        <SiteFooter />
      </body>
    </html>
  );
}
