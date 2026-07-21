import type { Metadata } from "next";
import Link from "next/link";
import { studioInfo } from "@/lib/seed-data";

export const metadata: Metadata = {
  title: "Maintenance | Piano Studio of Rene Johnson",
  robots: {
    index: false,
    follow: false
  }
};

export default function MaintenancePage() {
  return (
    <section className="min-h-[calc(100vh-94px)] border-b-2 border-black bg-[#fbfaf6]">
      <div className="mx-auto flex min-h-[calc(100vh-94px)] max-w-4xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-studioBlue">Piano Studio of Rene Johnson</p>
        <h1 className="max-w-3xl text-4xl font-black leading-[1.05] text-black sm:text-6xl">
          The website is briefly undergoing maintenance.
        </h1>
        <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-black">
          We are making a few updates and should be back online shortly. Current students and families can still reach the
          studio by email while the site is being updated.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`mailto:${studioInfo.email}`} className="studio-button px-6 py-4">
            Email the studio
          </Link>
        </div>
      </div>
    </section>
  );
}
