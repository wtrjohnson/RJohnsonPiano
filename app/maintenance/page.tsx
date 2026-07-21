import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Maintenance | Piano Studio of Rene Johnson",
  robots: {
    index: false,
    follow: false
  }
};

export default function MaintenancePage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#fbfaf6] px-6 py-16 text-center">
      <div className="mx-auto max-w-xl">
        <Image
          src="/RJLogo.png"
          alt="Piano Studio of Rene Johnson logo"
          width={132}
          height={132}
          priority
          className="mx-auto h-[132px] w-[132px] object-contain"
        />
        <h1 className="mt-8 text-3xl font-black leading-tight text-black sm:text-4xl">Website undergoing maintenance</h1>
        <p className="mt-4 text-lg font-medium leading-7 text-black/72">
          The Piano Studio of Rene Johnson website will be back online shortly.
        </p>
      </div>
    </section>
  );
}
