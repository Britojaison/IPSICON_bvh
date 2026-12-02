import type { ReactNode } from "react";
import type { SectionId } from "@/app/data/conference";
import { cn } from "@/app/lib/utils";

export function ConferenceSection({
  id,
  title,
  description,
  children,
  className,
  headingClassName,
}: {
  id: SectionId;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headingClassName?: string;
}) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24 py-12 sm:py-16 lg:py-20", className)}>
      <div className="site-container">
        <header className="mb-6 sm:mb-8">
          <h2 id={`${id}-heading`} className={cn("font-sans text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight text-[#565656]", headingClassName)}>
            {title}
          </h2>
          {description && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
