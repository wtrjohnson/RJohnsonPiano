"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  ["About", "/about"],
  ["Calendar", "/events"],
  ["Contact", "/contact"]
];

const lessonLinks = [
  ["School-Age Students", "/lessons"],
  ["Adult Students", "/lessons/adults"],
  ["Tuition", "/tuition"]
];

const resourceLinks = [
  ["Studio Policies", "/policies"],
  ["Theory Resources", "/resources"],
  ["Testimonials", "/testimonials"],
  ["Medley Blog", "/blog"]
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [lessonsOpen, setLessonsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true);
      return;
    }

    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (pathname === "/hero-lab" || pathname.startsWith("/admin")) {
    return null;
  }

  const isCondensed = !isHome || isScrolled;

  return (
    <>
      <header className="no-print fixed left-0 top-0 z-50 w-full bg-white transition-all duration-300">
        <div className="relative h-[94px] w-full">
          <Link
            href="/"
            className={`absolute left-6 flex items-center gap-3 text-black transition-all duration-300 sm:left-10 ${
              isCondensed ? "top-[23px]" : "top-[39px]"
            }`}
            aria-label="Piano Studio of Rene Johnson home"
          >
            <span
              className={`relative shrink-0 transition-all duration-300 ${
                isCondensed ? "h-12 w-12" : "h-[90px] w-[90px]"
              }`}
            >
              <Image src="/RJLogo.png" alt="Piano Studio of Rene Johnson logo" fill priority sizes={isCondensed ? "48px" : "90px"} />
            </span>
            <span
              className={`pointer-events-none absolute left-[60px] top-1/2 hidden w-[190px] -translate-y-1/2 font-black leading-tight transition-opacity duration-200 sm:block ${
                isCondensed ? "opacity-100" : "opacity-0"
              }`}
            >
            Piano Studio
              <span className="block text-sm font-medium text-black">
                of <span className="font-black">Rene Johnson</span>
              </span>
          </span>
          </Link>

          <nav
            className="absolute right-6 top-7 flex max-w-[calc(100vw-2rem)] items-center gap-1 overflow-visible text-[17px] font-medium sm:right-10 sm:text-[19px]"
            aria-label="Main navigation"
          >
            <div
              className="relative shrink-0"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setLessonsOpen(false);
                }
              }}
              onFocus={() => setLessonsOpen(true)}
              onMouseEnter={() => setLessonsOpen(true)}
              onMouseLeave={() => setLessonsOpen(false)}
            >
              <button
                type="button"
                className="px-3 py-2 text-black transition hover:text-studioBlue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studioBlue sm:px-5"
                aria-haspopup="true"
                aria-expanded={lessonsOpen}
              >
                Lessons
              </button>
              <div
                className={`absolute left-0 top-full z-50 min-w-[230px] border-2 border-black bg-white p-2 transition ${
                  lessonsOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                {lessonLinks.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setLessonsOpen(false)}
                    className="block px-4 py-3 text-base font-semibold text-black transition hover:bg-studioBlue hover:text-white"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            {nav.slice(0, 2).map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="shrink-0 px-3 py-2 text-black transition hover:text-studioBlue sm:px-5"
              >
                {label}
              </Link>
            ))}
            <div
              className="relative shrink-0"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setResourcesOpen(false);
                }
              }}
              onFocus={() => setResourcesOpen(true)}
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                type="button"
                className="px-3 py-2 text-black transition hover:text-studioBlue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-studioBlue sm:px-5"
                aria-haspopup="true"
                aria-expanded={resourcesOpen}
              >
                Resources
              </button>
              <div
                className={`absolute right-0 top-full z-50 min-w-[220px] border-2 border-black bg-white p-2 transition ${
                  resourcesOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                {resourceLinks.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setResourcesOpen(false)}
                    className="block px-4 py-3 text-base font-semibold text-black transition hover:bg-studioBlue hover:text-white"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            {nav.slice(2).map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="shrink-0 px-3 py-2 text-black transition hover:text-studioBlue sm:px-5"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {isHome ? null : <div className="h-[94px]" aria-hidden="true" />}
    </>
  );
}
