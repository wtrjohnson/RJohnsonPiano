import Link from "next/link";
import { ReceiptCalculator } from "@/components/receipt-calculator";
import { getTuitionSettings } from "@/lib/content";
import { normalizeTuitionTerms } from "@/lib/tuition";

export default async function FestivalPaymentsPage() {
  const terms = normalizeTuitionTerms(await getTuitionSettings());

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
            <p>If your student will participate in multiple festivals this term, select the first and add it to the receipt. Then select the second and add it, and so on.</p>
          </div>
        </header>

        <div className="py-10">
          <ReceiptCalculator terms={terms} variant="festival" />
        </div>
      </div>
    </section>
  );
}
