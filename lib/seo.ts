import type { Metadata } from "next";
import { env } from "@/lib/env";
import { studioInfo } from "@/lib/seed-data";

export const siteName = "Piano Studio of Rene Johnson";
export const defaultDescription = "Private piano lessons for school-age students and adults in Arlington, Virginia.";
export const defaultOgImage = "/homepage-hero-piano.webp";

export function siteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  const base = env.siteUrl.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  type = "website"
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
}): Metadata {
  const url = siteUrl(path);
  const imageUrl = image ? siteUrl(image) : siteUrl(defaultOgImage);

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: siteName
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl]
    }
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicSchool",
    "@id": siteUrl("/#studio"),
    name: siteName,
    url: siteUrl("/"),
    logo: siteUrl("/RJLogo.png"),
    image: siteUrl("/rene-johnson.jpg"),
    description: defaultDescription,
    telephone: studioInfo.phone,
    email: studioInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3800 N 18th Street",
      addressLocality: "Arlington",
      addressRegion: "VA",
      postalCode: "22207",
      addressCountry: "US"
    },
    areaServed: ["Arlington, VA", "Cherrydale, Arlington, VA"],
    founder: {
      "@type": "Person",
      name: "Rene Johnson"
    },
    sameAs: [siteUrl("/about")]
  };
}
