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
  descriptionClassName,
}: {
  id: SectionId;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-24 py-16 md:py-20", className)}>
      <div className="site-container">
        <header className="mt-0 mb-10 pt-0">
          <h2 id={`${id}-heading`} className={cn("mt-0 pt-0 font-display text-[36px] font-bold leading-[40px] text-[#2664a8]", headingClassName)}>
            {title}
          </h2>
          {description && <p className={cn("mt-3 max-w-3xl font-sans text-[16px] font-normal leading-[26px] text-[#000000]", descriptionClassName)}>{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
