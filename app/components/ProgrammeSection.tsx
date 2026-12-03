import {
  Activity,
  Brain,
  Compass,
  Cpu,
  HeartPulse,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react";
import { conferenceBrochure } from "@/app/data/conferenceBrochure";
import { ProgrammeDetailsTabs } from "./ProgrammeDetailsTabs";

const subThemeIcons = [
  HeartPulse,
  Brain,
  Stethoscope,
  Sparkles,
  Activity,
  Users,
  Compass,
  Layers,
  Cpu,
  Scale,
  ShieldCheck,
  Wallet,
] as const;

export function ProgrammeSection() {
  return (
    <div id="programme" tabIndex={-1} className="scroll-mt-24">
      {/* Solid Royal-Blue Split Band: Focal Theme & 12 Sub-Themes */}
      <section aria-labelledby="themes-heading" className="bg-[#235B9E] py-14 text-white sm:py-16 lg:py-20">
        <div className="site-container grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <h2 id="themes-heading" className="font-display text-[36px] font-bold leading-[40px] text-white">
              Focal Theme &amp; 12 Sub-Themes
            </h2>
            <p className="font-sans text-[16px] font-normal leading-[26px] text-blue-100">
              &ldquo;{conferenceBrochure.focalTheme}&rdquo;
            </p>
            <div className="space-y-1.5 pt-2">
              <h3 className="font-display text-[24px] font-bold leading-[32px] text-white">
                Pre-Conference Workshops
              </h3>
              <p className="font-sans text-[16px] font-normal leading-[26px] text-blue-100">
                23rd January 2027 · 2:00 PM – 5:00 PM (3 hours).
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {conferenceBrochure.subThemes.map((theme, index) => {
                const Icon = subThemeIcons[index % subThemeIcons.length];
                return (
                  <li key={theme} className="min-w-0">
                    <div className="flex h-full flex-col gap-3 rounded-2xl border border-white/15 bg-white p-4 shadow-none">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-[#EAF5FA] text-[#195578]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <p className="font-sans text-sm font-semibold leading-snug text-[#000000]">
                        {theme}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Tabbed Details Band: Workshops, Scientific Program PDF & Abstract Guidelines */}
      <section id="programme-schedule" tabIndex={-1} aria-label="Workshops, Scientific Program and Abstracts" className="scroll-mt-24 border-b border-slate-200 bg-[#FFFFFF] py-16 md:py-24">
        <div className="site-container">
          <ProgrammeDetailsTabs />
        </div>
      </section>
    </div>
  );
}
