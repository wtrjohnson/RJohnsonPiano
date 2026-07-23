import { PageShell } from "@/components/page-shell";
import { RichTextContent } from "@/components/rich-text-content";
import { getTestimonials } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Testimonials | Piano Studio of Rene Johnson",
  description: "Read kind words from studio families and students about piano lessons with Rene Johnson.",
  path: "/testimonials"
});

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <PageShell eyebrow="What families say" title="Kind words from studio families." />
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="studio-offset-shadow flex flex-col justify-between rounded-t-[56px] border-2 border-studioBlue bg-white px-6 pb-5 pt-10 text-black"
            >
              <blockquote className="text-base font-medium leading-8 text-black/74">
                <RichTextContent html={testimonial.quote} />
              </blockquote>
              <figcaption className="mt-7 border-t-2 border-studioBlue/25 pt-4 font-black">
                {testimonial.name}
                <span className="block text-sm font-medium text-black/62">{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
