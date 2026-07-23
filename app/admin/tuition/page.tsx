import { saveTuitionPricing } from "@/app/actions/admin";
import { TuitionPricingEditor } from "@/components/admin/tuition-pricing-editor";
import { requireAdmin } from "@/lib/auth";
import { getTuitionPricingConfig } from "@/lib/content";
import { hasDatabase } from "@/lib/env";

export default async function AdminTuitionPage() {
  await requireAdmin();
  const pricingConfig = await getTuitionPricingConfig();
  const databaseReady = hasDatabase();

  return (
    <section className="min-w-0 overflow-x-hidden bg-white">
      <div className="mx-auto min-w-0 max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
            <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Tuition Settings</h1>
          </div>
        </header>

        <TuitionPricingEditor config={pricingConfig} action={saveTuitionPricing} canSave={databaseReady} />
      </div>
    </section>
  );
}
