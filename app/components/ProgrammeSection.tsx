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
      <section aria-labelledby="themes-heading" className="bg-[#235B9E] py-16 text-white md:py-20">
        <div className="site-container grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 id="themes-heading" className="mt-0 pt-0 font-display text-[36px] font-bold leading-[40px] text-white">
              Focal Theme &amp; 12 Sub-Themes
            </h2>
            <p className="font-sans text-[16px] font-normal leading-[26px] text-blue-100">
              &ldquo;{conferenceBrochure.focalTheme}&rdquo;
            </p>
            <div className="mt-6 max-w-md space-y-4 border-l-2 border-[#f58634]/80 pl-4">
              <p className="font-sans text-[16px] font-normal leading-[26px] text-[#FFFFFF]">
                Designed for clinicians, mental health professionals, spiritual care practitioners, researchers, educators, and students, these 12 sub-themes translate psychosocial and spiritual perspectives into practical, evidence-informed, and compassionate clinical care.
              </p>
              <p className="mt-4 border-t border-white/20 pt-3 font-sans text-sm text-white/95">
                12 Sub-Themes · 23–24 January 2027 · Bhaktivedanta Hospital &amp; Research Institute, Mira Road East, Mumbai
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
                      <p className="font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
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
      <section id="programme-schedule" tabIndex={-1} aria-label="Workshops, Scientific Program and Abstracts" className="scroll-mt-24 border-b border-slate-200 bg-[#FFFFFF] py-16 md:py-20">
        <div className="site-container">
          <ProgrammeDetailsTabs />
        </div>
      </section>
    </div>
  );
}
