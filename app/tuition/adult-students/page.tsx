import Link from "next/link";
import { ReceiptCalculator } from "@/components/receipt-calculator";
import { getTuitionPricingConfig, getTuitionSettings } from "@/lib/content";
import { normalizeTuitionTerms } from "@/lib/tuition";
import { pageMetadata } from "@/lib/seo";
import { studioInfo } from "@/lib/seed-data";

export const metadata = pageMetadata({
  title: "Adult Piano Tuition | Piano Studio of Rene Johnson",
  description: "Calculate adult piano lesson tuition for students not participating in class lessons or recitals.",
  path: "/tuition/adult-students"
});

export default async function AdultTuitionPage() {
  const [terms, pricingConfig] = await Promise.all([getTuitionSettings().then(normalizeTuitionTerms), getTuitionPricingConfig()]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/tuition" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Tuition
        </Link>
        <header className="mt-8 border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Lessons for Adults</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">
            Adult tuition for students not participating in class lessons or recitals.
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg font-medium leading-8 text-black/72">
            <p>Please contact Rene to schedule a time before making your payment.</p>
            <p>Tuition deadlines for the year are August 15, 2026, January 3, 2027, March 20, 2027, and May 29, 2027.</p>
            <p>
              Preferred payment method for all students is Zelle through your bank. Please include the student name and what the payment is for. You can find Rene at {studioInfo.zelle}.
            </p>
            <p>
              Rene will provide recommendations for books, which can be ordered from Amazon or Foxes Music Store in Falls Church. Event fees will be billed separately to students participating in NVMTA festivals.
            </p>
            <p>
              Send Rene a note with any questions through the <Link href="/contact" className="font-black text-studioBlue underline underline-offset-4">contact page</Link>.
            </p>
          </div>
        </header>

        <div className="py-10">
          <ReceiptCalculator terms={terms} variant="adult" pricingConfig={pricingConfig} />
        </div>
      </div>
    </section>
  );
}
