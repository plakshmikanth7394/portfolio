import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  id,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  id: string;
}) {
  return (
    <div className="reveal mb-10 max-w-2xl sm:mb-14">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-gold">
        <span>{index}</span>
        <span aria-hidden className="h-px w-10 bg-gold/50" />
        <span className="text-silver">{eyebrow}</span>
      </p>
      <h2 id={`${id}-title`} className="font-display text-3xl font-bold leading-[1.1] text-steel sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p> : null}
    </div>
  );
}
