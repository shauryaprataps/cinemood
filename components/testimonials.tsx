import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials() {
  return (
    <MotionSection id="community">
      <div className="container">
        <SectionHeading
          eyebrow="Community"
          title="Built for people who choose by feeling"
          description="Early viewers, curators, and founders are using CineMood to make watch nights less random."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-brand border border-border bg-surface p-7"
            >
              <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
              <p className="mt-8 text-lg leading-8 text-white/82">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-8 border-t border-border pt-5">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-secondary">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
