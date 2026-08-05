import { Film } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-brand border border-dashed border-border bg-surface p-10 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/12 text-primary">
        <Film className="h-7 w-7" />
      </div>
      <h3 className="mt-6 font-sans text-xl font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-3 max-w-md leading-7 text-secondary">{description}</p>
    </div>
  );
}
