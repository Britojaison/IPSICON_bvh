import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { conference } from "@/app/data/conference";
import { conferenceBrochure, formatBrochureFee } from "@/app/data/conferenceBrochure";
import { programmeDays, programmeTracks, scientificHall, workshops, type WorkshopItem } from "@/app/data/programme";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { ProgrammeSchedule } from "./ProgrammeSchedule";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

function ProgrammeVisual({ placeholderLabel, dimensions }: Pick<WorkshopItem, "placeholderLabel" | "dimensions">) {
  const { width, height } = dimensions;

  return (
    <AssetPlaceholder
      asset={{ label: placeholderLabel, dimensions: `${width} × ${height}` }}
      style={{ aspectRatio: `${width} / ${height}` }}
      className="w-full"
      showDimensions
    />
  );
}

export function ProgrammeSection() {
  const { venue } = conference;

  return (
    <ConferenceSection
      id="programme"
      title="Programme & Workshops"
      description={`${conferenceBrochure.dates.workshops}. ${conferenceBrochure.dates.conference}.`}
      className="bg-light-blue"
    >
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.42fr)]">
        <Card className="min-w-0 p-4 sm:p-6">
          <ProgrammeSchedule programmeDays={programmeDays} programmeTracks={programmeTracks} />
        </Card>
        <Card className="p-4 sm:p-5">
          <ProgrammeVisual {...scientificHall} />
          <a href="#venue" className="mt-4 flex items-start gap-2 rounded-sm text-sm leading-relaxed text-primary hover:underline">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="block font-semibold">{venue.name}</span>
              <span className="block text-muted">{venue.location}</span>
            </span>
          </a>
        </Card>
      </div>

      <section aria-labelledby="programme-workshops-heading" className="mt-10 border-t border-accent-border pt-8 sm:mt-12">
        <h3 id="programme-workshops-heading" className="font-sans text-3xl font-semibold leading-tight text-[#565656] sm:text-4xl">
          Pre-conference workshops
        </h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workshops.map(({ id, title, scheduleNote, facilitator, affiliation, placeholderLabel, dimensions }) => (
            <li key={id} className="min-w-0">
              <Card className="flex h-full flex-col overflow-hidden">
                <div className="border-b border-line bg-surface p-4">
                  <ProgrammeVisual placeholderLabel={placeholderLabel} dimensions={dimensions} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-start gap-2 text-sm leading-snug font-medium text-primary">
                    <CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {scheduleNote}
                  </p>
                  <h4 className="mt-2 font-sans text-2xl font-semibold leading-tight text-[#565656]">{title}</h4>
                  <dl className="mt-4 space-y-2 text-sm leading-relaxed text-ink">
                    <div>
                      <dt className="inline font-semibold text-navy">Facilitators</dt>{" "}
                      <dd className="inline text-muted">{facilitator}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy">Affiliation</dt>
                      <dd>{affiliation}</dd>
                    </div>
                  </dl>
                  <p className="mt-auto pt-4 text-sm font-semibold text-primary">
                    Indian {formatBrochureFee(conferenceBrochure.workshops.indianFee)} · International {formatBrochureFee(conferenceBrochure.workshops.internationalFee)}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-primary">
          {conferenceBrochure.workshops.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
        <Button asChild size="lg" className="mt-6">
          <a href="#registration">Register for Workshops <ArrowRight aria-hidden="true" /></a>
        </Button>
      </section>
    </ConferenceSection>
  );
}
