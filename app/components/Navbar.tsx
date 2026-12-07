import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import type { AssetPlaceholder as PlaceholderData } from "@/app/data/conference";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { Button } from "./ui/button";

export function Navbar({
  registration,
  hospitalLogo,
  title,
}: {
  registration: { label: string; url: string | null };
  hospitalLogo: PlaceholderData;
  title: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
      <a className="skip-link" href="#ipsicon-2027">Skip to content</a>

      <div className="site-container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
        <a href="#ipsicon-2027" aria-label={`${title}`} className="flex shrink-0 items-center rounded-lg">
          <AssetPlaceholder asset={hospitalLogo} className="shrink-0" imageClassName="h-9 w-auto sm:h-10" priority />
        </a>

        <div className="hidden items-center gap-2 lg:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FA] px-3.5 py-1.5 text-xs font-semibold text-[#195578]">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            23–24 January 2027
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FA] px-3.5 py-1.5 text-xs font-semibold text-[#195578]">
            <MapPin className="size-3.5" aria-hidden="true" />
            Mira Road East, Mumbai
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="text-sm font-semibold text-[#195578] underline-offset-4 hover:underline"
          >
            Contact Us
          </a>
          <Button asChild className="bg-[#F68B37] text-white hover:bg-[#F68B37]/90">
            <a
              href={registration.url ?? "#registration"}
              target={registration.url ? "_blank" : undefined}
              rel={registration.url ? "noopener noreferrer" : undefined}
            >
              {registration.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
