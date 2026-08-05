import { moods } from "@/lib/content";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function MoodGrid() {
  return (
    <MotionSection id="explore">
      <div className="container">
        <SectionHeading
          eyebrow="Explore by Mood"
          title="Start with the feeling"
          description="Browse emotional entry points designed for real life, not shelf categories."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moods.map((mood) => {
            const Icon = mood.icon;

            return (
              <article
                key={mood.label}
                className="group rounded-brand border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card"
              >
                <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-primary/12 text-primary transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-white">
                  {mood.label}
                </h3>
                <p className="mt-3 leading-7 text-secondary">{mood.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
