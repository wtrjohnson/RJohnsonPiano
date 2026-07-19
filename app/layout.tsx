import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { BluePicker } from "@/components/blue-picker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Piano Studio of Rene Johnson",
  description: "Private piano lessons for school-age students and adults in Arlington, Virginia.",
  icons: {
    icon: "/RJLogo.png",
    shortcut: "/RJLogo.png",
    apple: "/RJLogo.png"
  },
  verification: env.googleSiteVerification
    ? {
        google: env.googleSiteVerification
      }
    : undefined
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const showDesignTools = process.env.NODE_ENV === "development";

  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {showDesignTools ? <BluePicker /> : null}
        <Analytics />
      </body>
    </html>
  );
}
