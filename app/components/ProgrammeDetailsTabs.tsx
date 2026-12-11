"use client";

import { CalendarDays, CheckCircle2, Download, FileText, Mail } from "lucide-react";
import { conferenceBrochure, formatBrochureFee } from "@/app/data/conferenceBrochure";
import { programmeDays, programmeTracks } from "@/app/data/programme";
import { ProgrammeSchedule } from "./ProgrammeSchedule";
import { Button } from "./ui/button";
import { Tabs } from "./ui/tabs";

const detailTabs = [
  { id: "scientific-program", label: "Scientific Program" },
  { id: "workshops", label: "Workshop Program" },
  { id: "abstracts", label: "Abstract Guidelines" },
] as const;

const workshopObjectives = [
  "Build core competencies in integrating psychosocial and spiritual care into clinical practice.",
  "Translate theoretical psycho-spiritual models into structured, evidence-informed interventions.",
  "Strengthen research design, measurement, and evaluation skills for clinical and academic teams.",
  "Foster hands-on interdisciplinary dialogue across psychology, medicine, and palliative care.",
] as const;

const workshopSessions = conferenceBrochure.workshops.items;

// TODO: Set finalized Scientific Program PDF path under public/ once published.
const scientificProgramPdfPath: string | null = null;

export function ProgrammeDetailsTabs() {
  const [req1, req2, req3, req4, req5, req6] = conferenceBrochure.abstracts.requirements;
  const submissionSpecs = [req1, req2, req3];
  const reviewAndPresentationRules = [req4, req5, req6];

  return (
    <Tabs
      label="Workshops, scientific program, and abstract guidelines"
      tabs={detailTabs}
      variant="editorial"
    >
      {(tabId) => {
        if (tabId === "workshops") {
          return (
            <div className="pt-2">
              {/* Part 1: 4 Workshop Objectives */}
              <div>
                <h3 className="mb-6 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                  Workshop Objectives (23 January 2027 · 2:00 PM – 5:00 PM)
                </h3>
                <ul className="grid list-disc gap-x-12 gap-y-5 pl-5 marker:text-[#195578] sm:grid-cols-2">
                  {workshopObjectives.map((objective) => (
                    <li key={objective} className="font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>

              <hr className="my-10 border-t border-[#E2E8F0]" />

              {/* Part 2: 3 Workshop Session Cards */}
              <ul className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-8">
                {workshopSessions.map(({ id, title, facilitator, affiliation }) => (
                  <li key={id} className="min-w-0">
                    <div className="flex h-full flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#235B9E] bg-white p-5 shadow-none sm:p-6 md:p-8">
                      <p className="mb-3 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#195578] sm:mb-4">
                        <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
                        23rd Jan 2027 · {conferenceBrochure.workshops.time}
                      </p>
                      <h4 className="mb-4 font-display text-[20px] leading-snug font-bold text-[#2664a8] sm:mb-5 sm:text-[22px] sm:leading-[30px]">
                        {title}
                      </h4>
                      <div className="mt-auto space-y-2 border-t border-slate-100 pt-3.5 font-sans text-sm leading-relaxed text-[#000000] sm:pt-4">
                        <p>
                          <strong className="font-semibold text-[#172D65]">Facilitator:</strong> {facilitator}
                        </p>
                        <p className="text-xs text-slate-600">{affiliation}</p>
                        <p className="pt-1 font-sans text-xs font-semibold text-[#195578]">
                          Indian: {formatBrochureFee(conferenceBrochure.workshops.indianFee)} · International: {formatBrochureFee(conferenceBrochure.workshops.internationalFee)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (tabId === "scientific-program") {
          return (
            <div className="space-y-8 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                    Scientific Program (23–24 January 2027)
                  </h3>
                  <p className="font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
                    Explore the full Day 1 (Pre-Conference Workshops) and Day 2 (Main Conference) schedule below, including parallel scientific sessions and oral paper presentations.
                  </p>
                </div>

                {/* TODO: Replace scientificProgramPdfPath with the finalized Scientific Program PDF URL */}
                {scientificProgramPdfPath ? (
                  <Button asChild size="lg" className="bg-[#235B9E] text-white shadow-none hover:bg-[#235B9E]/90">
                    <a href={scientificProgramPdfPath} download>
                      Download Scientific Program PDF <Download aria-hidden="true" />
                    </a>
                  </Button>
                ) : (
                  <div className="flex flex-col items-start gap-1.5">
                    <Button type="button" disabled size="lg" variant="outline" className="shadow-none">
                      View / Download Scientific Program PDF <Download aria-hidden="true" />
                    </Button>
                    <p className="font-sans text-xs text-[#000000]">
                      Finalized Scientific Program PDF coming soon (TODO: attach PDF link).
                    </p>
                  </div>
                )}
              </div>

              <ProgrammeSchedule programmeDays={programmeDays} programmeTracks={programmeTracks} />
            </div>
          );
        }

        return (
          <div className="space-y-6 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                  Abstract Submission Guidelines
                </h3>
                <p className="mt-1 font-sans text-sm text-[#000000]">
                  Submission deadline: <strong className="font-semibold text-[#172D65]">{conferenceBrochure.abstracts.deadline}</strong> · Word limit: <strong className="font-semibold text-[#172D65]">250 words (.doc / .docx only)</strong>
                </p>
              </div>
              <a
                href={`mailto:${conferenceBrochure.abstracts.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#EAF5FA] px-3.5 py-2 font-sans text-sm font-semibold text-[#195578] hover:underline"
              >
                <Mail className="size-4" aria-hidden="true" />
                {conferenceBrochure.abstracts.email}
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2 md:divide-x md:divide-[#E2E8F0]">
              <div className="space-y-3 md:pr-6">
                <h4 className="font-sans text-sm font-semibold tracking-wider text-[#195578] uppercase">
                  Formatting &amp; File Specifications
                </h4>
                <ul className="space-y-3 font-sans text-sm leading-relaxed text-[#000000]">
                  {submissionSpecs.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <FileText className="mt-0.5 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-[#E2E8F0] pt-6 md:border-t-0 md:pl-6 md:pt-0">
                <h4 className="font-sans text-sm font-semibold tracking-wider text-[#195578] uppercase">
                  Structure, Review &amp; Presentation Rules
                </h4>
                <ul className="space-y-3 font-sans text-sm leading-relaxed text-[#000000]">
                  {reviewAndPresentationRules.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      }}
    </Tabs>
  );
}
