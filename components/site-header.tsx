"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const nav = [
  ["About", "/about"],
  ["Calendar", "/events"],
  ["Contact", "/contact"]
];

const lessonLinks = [
  ["School-Age Students", "/lessons"],
  ["Adult Students", "/lessons/adults"],
  ["Tuition", "/tuition"],
  ["Testimonials", "/testimonials"]
];

const resourceLinks = [
  ["Studio Policies", "/policies"],
  ["Theory Resources", "/resources"],
  ["Medley Blog", "/blog"]
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrollSentinelRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lessonsOpen, setLessonsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"main" | "lessons" | "resources">("main");

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true);
      return;
    }

    const sentinel = scrollSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    setLessonsOpen(false);
    setResourcesOpen(false);
    setMobileNavOpen(false);
    setMobilePanel("main");
  }, [pathname]);

  if (pathname === "/hero-lab" || pathname === "/maintenance" || pathname.startsWith("/admin")) {
    return null;
  }

  const isCondensed = !isHome || isScrolled || mobileNavOpen;

  return (
    <>
      {isHome ? <div ref={scrollSentinelRef} className="absolute left-0 top-8 h-px w-px" aria-hidden="true" /> : null}
      <header className="no-print fixed left-0 top-0 z-50 w-full bg-white">
        <div className="relative h-[94px] w-full">
          <Link
            href="/"
            className="absolute left-6 top-0 h-[94px] w-[300px] text-black sm:left-10"
            aria-label="Piano Studio of Rene Johnson home"
          >
            <span
              className={`absolute left-0 top-[39px] h-[90px] w-[90px] transition-opacity duration-200 ${
                isCondensed ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image src="/RJLogo.png" alt="Piano Studio of Rene Johnson logo" fill priority sizes="90px" />
            </span>
            <span
              className={`absolute left-0 top-[23px] h-12 w-12 transition-opacity duration-200 ${
                isCondensed ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!isCondensed}
            >
              <Image src="/RJLogo.png" alt="" fill priority sizes="48px" />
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

          <button
            type="button"
            className="absolute right-4 top-6 inline-flex h-12 w-12 items-center justify-center border-2 border-black bg-white text-black transition hover:bg-studioBlue hover:text-white md:hidden"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileNavOpen((isOpen) => {
                if (isOpen) setMobilePanel("main");
                return !isOpen;
              });
            }}
          >
            {mobileNavOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>

          <nav
            className="absolute right-6 top-7 hidden max-w-[calc(100vw-2rem)] items-center gap-1 overflow-visible text-[17px] font-medium sm:right-10 sm:text-[19px] md:flex"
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
        <nav
          id="mobile-navigation"
          className={`border-y-2 border-black bg-white px-4 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.12)] md:hidden ${
            mobileNavOpen ? "block" : "hidden"
          }`}
          aria-label="Mobile navigation"
        >
          {mobilePanel === "main" ? (
            <div className="grid divide-y-2 divide-black/10">
              <MobilePanelButton label="Lessons" onClick={() => setMobilePanel("lessons")} />
              <MobileNavLink label="About" href="/about" />
              <MobileNavLink label="Calendar" href="/events" />
              <MobilePanelButton label="Resources" onClick={() => setMobilePanel("resources")} />
              <MobileNavLink label="Contact" href="/contact" />
            </div>
          ) : (
            <div>
              <button
                type="button"
                onClick={() => setMobilePanel("main")}
                className="mb-2 inline-flex items-center gap-2 py-2 text-sm font-black uppercase tracking-[0.12em] text-studioBlue"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Menu
              </button>
              <p className="border-b-2 border-black/10 pb-3 text-2xl font-black text-black">
                {mobilePanel === "lessons" ? "Lessons" : "Resources"}
              </p>
              <div className="grid divide-y-2 divide-black/10">
                {(mobilePanel === "lessons" ? lessonLinks : resourceLinks).map(([label, href]) => (
                  <MobileNavLink key={href} label={label} href={href} />
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>
      {isHome ? null : <div className="h-[94px]" aria-hidden="true" />}
    </>
  );
}

function MobileNavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link href={href} className="block py-4 text-lg font-black text-black transition hover:text-studioBlue">
      {label}
    </Link>
  );
}

function MobilePanelButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between py-4 text-left text-lg font-black text-black transition hover:text-studioBlue"
    >
      {label}
      <ChevronRight size={22} aria-hidden="true" />
    </button>
  );
}
