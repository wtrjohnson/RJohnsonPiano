import Link from "next/link";
import { ReceiptCalculator } from "@/components/receipt-calculator";
import { getTuitionPricingConfig, getTuitionSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { normalizeTuitionTerms } from "@/lib/tuition";

export const metadata = pageMetadata({
  title: "Festival Payments | Piano Studio of Rene Johnson",
  description: "Calculate piano festival registration payments for students participating in NVMTA and studio events.",
  path: "/tuition/festival-payments"
});

export default async function FestivalPaymentsPage() {
  const [terms, pricingConfig] = await Promise.all([getTuitionSettings().then(normalizeTuitionTerms), getTuitionPricingConfig()]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/tuition" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Tuition
        </Link>
        <header className="mt-8 border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Festival Payments</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">
            Festival registration payment calculator.
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg font-medium leading-8 text-black/72">
            <p>Please select which festival or festivals your student will participate in this term.</p>
            <p>If your student will participate in more than one festival, please complete one receipt at a time.</p>
          </div>
        </header>

        <div className="py-10">
          <ReceiptCalculator terms={terms} variant="festival" pricingConfig={pricingConfig} />
        </div>
      </div>
    </section>
  );
}
