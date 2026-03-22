"use client";

import { ChevronDown } from "lucide-react";

import { promotionThesis } from "@/lib/data/promotion-thesis";
import { cn } from "@/lib/utils";

function ThesisParagraph({ text }: { text: string }) {
  const isBullet = text.startsWith("・");
  return (
    <p
      className={cn(
        "text-sm leading-7 md:text-[15px] md:leading-8",
        isBullet
          ? "font-medium text-foreground/90"
          : "text-pretty indent-[1em] text-muted-foreground",
      )}
    >
      {text}
    </p>
  );
}

export function ThesisAccordionSection() {
  return (
    <section
      id={promotionThesis.sectionId}
      className="surface-card fade-in-up-delay scroll-mt-24 space-y-6 rounded-2xl border px-6 py-7 md:px-8"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold md:text-xl">{promotionThesis.title}</h2>
        <p className="text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          {promotionThesis.lead}
        </p>
      </div>

      <div className="space-y-2">
        {promotionThesis.sections.map((section, index) => (
          <details
            key={section.id}
            className="group rounded-xl border border-border/70 bg-muted/15 open:border-primary/25 open:bg-muted/25"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">{section.title}</span>
              <ChevronDown
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="space-y-4 border-t border-border/60 px-4 py-4">
              {section.paragraphs.map((p, i) => (
                <ThesisParagraph key={`${section.id}-${i}`} text={p} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
