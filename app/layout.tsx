import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { BluePicker } from "@/components/blue-picker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { env } from "@/lib/env";
import { defaultDescription, localBusinessJsonLd, pageMetadata, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: siteName,
    description: defaultDescription,
    path: "/"
  }),
  metadataBase: new URL(siteUrl("/")),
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }} />
        {showDesignTools ? <BluePicker /> : null}
        <Analytics />
      </body>
    </html>
  );
}
