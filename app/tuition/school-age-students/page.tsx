import Link from "next/link";
import { ReceiptCalculator } from "@/components/receipt-calculator";
import { getTuitionPricingConfig, getTuitionSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { normalizeTuitionTerms } from "@/lib/tuition";

export const metadata = pageMetadata({
  title: "School-Age Piano Tuition | Piano Studio of Rene Johnson",
  description: "Calculate tuition for K-12 piano students, including private lessons, class lessons, recitals, and required theory events.",
  path: "/tuition/school-age-students"
});

const dueDates = [
  ["Fall", "August 15, 2026", "August 31-December 17, 2026"],
  ["Winter", "January 3, 2027", "January 4-March 30, 2027"],
  ["Spring", "March 20, 2027", "April 1-June 17, 2027"],
  ["Summer", "May 29, 2027", "June 18-August 26, 2027"]
];

const parentTopics = [
  ["Week 1", "Overview of the studio plan for the year, charts, festivals, recitals, general expectations, studio policy, and swap list."],
  ["Week 2", "A typical lesson, lesson assignments, practicing strategies, solving issues in a piece, and how to be supportive piano parents."],
  ["Week 3", "Technique, terms, using a metronome, ear training, sight reading, and preparing for recitals."]
];

const tuitionCoverage = [
  "Membership in professional organizations, continuing education, and attendance at state and national music teacher association conferences",
  "Annual music teacher certification dues",
  "Trips to the music store and individualized planning",
  "Studio expenses including piano tuning, computer, copying, and website",
  "Self-employment taxes, business license, and property tax",
  "Support for festivals and competitions",
  "Private lesson time with your teacher",
  "Group lessons multiple times during the year",
  "Regular recitals two to three times per year"
];

export default async function SchoolAgeTuitionPage() {
  const [terms, pricingConfig] = await Promise.all([getTuitionSettings().then(normalizeTuitionTerms), getTuitionPricingConfig()]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/tuition" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Tuition
        </Link>
        <header className="mt-8 border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">School-Aged Student Tuition</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">
            Piano, Class Lesson, and Recital Payments for K-12 Students
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-black/72">
            After deciding with Rene on your child’s lesson day and length, choose the correct categories below to calculate a total tuition amount.
          </p>
        </header>

        <div className="grid gap-10 py-10">
          <div className="max-w-4xl space-y-8">
            <section>
              <h2 className="text-2xl font-black">Due dates</h2>
              <div className="mt-5 divide-y-2 divide-black/12 border-y-2 border-black/12">
                {dueDates.map(([term, dueDate, termDates]) => (
                  <div key={term} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr]">
                    <p className="font-black text-studioBlue">{term}</p>
                    <p className="font-medium leading-7 text-black/72">
                      {dueDate} <span className="text-black/48">(Term is {termDates})</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-semibold text-black/72">Late fees are $20.</p>
            </section>

            <section className="space-y-4 font-medium leading-8 text-black/72">
              <p>
                Tuition for private lessons includes class lessons and recitals if scheduled. Theory Mastery Day is included in Winter Term tuition because it is required of all school-age students, except optional for Primer level.
              </p>
              <p>
                Registration fees for Fall Festival, Bach/Baroque Festival, and Sonata Festival are not included in regular tuition and are paid separately when Rene sends the payment request. Books are not included in tuition.
              </p>
              <p className="font-black text-black">
                Preferred payment method for all students is Zelle through your bank. Please include the student name and
                what the payment is for. You can find Rene at r@renej.us or 703-362-4699.
              </p>
              <p>
                Payment of tuition indicates acceptance of <Link href="/policies" className="font-black text-studioBlue underline underline-offset-4">Studio Policies</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black">Piano Parent Crash Course</h2>
              <p className="mt-4 font-medium leading-8 text-black/72">
                September 21, 2026, October 5, 2026, October 12, 2026. A three-week course to support parents in helping
                their children get the most out of piano lessons. The course is $100 for the whole program or $40 per
                class, with a minimum enrollment of two per class.
              </p>
              <div className="mt-5 grid gap-4">
                {parentTopics.map(([week, text]) => (
                  <div key={week} className="border-l-4 border-studioBlue pl-4">
                    <h3 className="font-black">{week}</h3>
                    <p className="mt-1 font-medium leading-7 text-black/72">{text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black">Parents: What does tuition cover?</h2>
              <ul className="mt-5 grid gap-3">
                {tuitionCoverage.map((item) => (
                  <li key={item} className="border-l-4 border-studioBlue pl-4 font-medium leading-7 text-black/72">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <ReceiptCalculator terms={terms} variant="school" pricingConfig={pricingConfig} />
        </div>
      </div>
    </section>
  );
}
