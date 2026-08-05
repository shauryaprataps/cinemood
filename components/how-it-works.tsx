import { ArrowDown } from "lucide-react";
import { steps } from "@/lib/content";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function HowItWorks() {
  return (
    <MotionSection>
      <div className="container">
        <SectionHeading
          eyebrow="How It Works"
          title="A calmer way to decide what to watch"
          description="CineMood turns vague cravings into precise recommendation intent."
        />
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.title}
                className="relative rounded-brand border border-border bg-card p-7"
              >
                <div className="mb-10 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-black">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-secondary">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-sans text-2xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-4 leading-7 text-secondary">{step.description}</p>
                {index < steps.length - 1 ? (
                  <ArrowDown className="absolute -bottom-8 left-1/2 z-10 h-6 w-6 -translate-x-1/2 text-primary lg:-right-8 lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:rotate-[-90deg]" />
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
