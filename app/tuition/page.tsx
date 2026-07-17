import { PageShell } from "@/components/page-shell";
import { ReceiptCalculator } from "@/components/receipt-calculator";
import { getTuitionSettings } from "@/lib/content";

export default async function TuitionPage() {
  const terms = await getTuitionSettings();
  return (
    <>
      <PageShell eyebrow="Tuition receipt" title="Calculate a printable semester lesson receipt.">
        <p>
          Enter the details from your lesson contract to estimate the amount due. This calculator does not collect payment
          or save receipt information.
        </p>
      </PageShell>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ReceiptCalculator terms={terms} />
      </section>
    </>
  );
}
