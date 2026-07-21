"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { studioInfo } from "@/lib/seed-data";

const mainLinks = [
  ["Home", "/"],
  ["Lessons", "/lessons"],
  ["About Rene", "/about"],
  ["Contact", "/contact"]
];

const familyLinks = [
  ["Studio Calendar", "/events"],
  ["Studio Policies", "/policies"],
  ["Tuition Receipt", "/tuition"],
  ["Theory Resources", "/resources"],
  ["Medley Blog", "/blog"]
];

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/maintenance" || pathname.startsWith("/admin")) return null;

  return (
    <footer className="no-print border-t-2 border-black bg-studioBlue text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1.3fr] lg:px-8">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex rounded-full bg-white p-2" aria-label="Piano Studio of Rene Johnson home">
            <Image src="/RJLogo.png" alt="Piano Studio of Rene Johnson logo" width={74} height={74} className="h-[74px] w-[74px]" />
          </Link>
          <p className="mt-5 text-2xl font-black leading-tight">{studioInfo.studioName}</p>
          <p className="mt-4 text-sm font-semibold leading-6 text-white/82">{studioInfo.area}</p>
          <div className="mt-5 space-y-1 text-sm font-semibold text-white/82">
            <p>{studioInfo.phone}</p>
            <p>{studioInfo.email}</p>
          </div>
        </div>

        <nav aria-label="Footer main navigation">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-white">Studio</p>
          <div className="mt-4 grid gap-2 text-sm font-semibold text-white/82">
            {mainLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-white hover:underline">
                {label}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Footer family resources">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-white">Resources</p>
          <div className="mt-4 grid gap-2 text-sm font-semibold text-white/82">
            {familyLinks.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-white hover:underline">
                {label}
              </Link>
            ))}
          </div>
        </nav>

        <div>
          <p className="text-sm font-black uppercase tracking-[0.12em] text-white">Medley Blog</p>
          <p className="mt-4 text-sm font-semibold leading-6 text-white/82">
            Get studio notes, practice ideas, recital reflections, and music-learning updates in your inbox.
          </p>
          <div className="mt-5">
            <NewsletterSignup />
          </div>
        </div>
      </div>

      <div className="border-t-2 border-white/35">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm font-semibold text-white/78 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {studioInfo.studioName}</p>
          <div className="flex flex-wrap gap-4">
            <Link className="transition hover:text-white hover:underline" href="/admin">
              Teacher Admin
            </Link>
            <Link className="transition hover:text-white hover:underline" href="/contact">
              Contact Rene
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
