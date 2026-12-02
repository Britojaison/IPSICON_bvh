import { CalendarDays, GraduationCap, MapPin, Quote } from "lucide-react";
import { aboutContent } from "@/app/data/aboutSpeakers";
import { conference } from "@/app/data/conference";
import { conferenceBrochure } from "@/app/data/conferenceBrochure";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { Card } from "./ui/card";

export function AboutSection() {
  const { heading, introduction, dates, host, welcome } = aboutContent;

  return (
    <ConferenceSection id="about" title={heading} className="border-y border-line bg-surface">
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="h-full p-5 sm:p-7">
          <p className="max-w-prose text-sm leading-relaxed text-ink sm:text-base">{introduction}</p>
          <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
            <div>
              <dt className="flex items-center gap-2.5 font-semibold text-navy">
                <CalendarDays className="size-4 text-primary" aria-hidden="true" /> Conference dates
              </dt>
              <dd className="mt-1 pl-[1.625rem] text-muted">{dates}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2.5 font-semibold text-navy">
                <MapPin className="size-4 text-primary" aria-hidden="true" /> Conference host
              </dt>
              <dd className="mt-1 pl-[1.625rem] leading-relaxed text-muted">
                <a className="text-primary underline underline-offset-4" href={conferenceBrochure.organizer.website}>{host.name}</a>, {conferenceBrochure.organizer.city}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2.5 font-semibold text-navy">
                <GraduationCap className="size-4 text-primary" aria-hidden="true" /> Academic partners
              </dt>
              <dd className="mt-1 pl-[1.625rem] text-muted">
                <ul className="space-y-0.5 leading-relaxed">
                  {conference.partners.map(({ name, acronym }) => <li key={acronym}>{name} ({acronym})</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </Card>
        <Card className="flex h-full flex-col border-accent-border bg-light-blue p-5 sm:p-7">
          <div className="mb-3 flex items-center gap-2.5 text-primary" aria-hidden="true">
            <Quote className="size-5" />
            <span className="h-0.5 w-5 rounded-full bg-cta" />
          </div>
          <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656] sm:text-3xl">{welcome.heading}</h3>
          <figure className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_9rem]">
            <blockquote className="text-sm leading-relaxed text-ink sm:text-base">
              <p>{welcome.message}</p>
            </blockquote>
            <AssetPlaceholder asset={welcome.portrait} className="aspect-[8/9] w-36 lg:col-start-2 lg:row-span-2" showDimensions />
            <figcaption className="text-sm font-semibold text-primary">{welcome.attribution}</figcaption>
          </figure>
        </Card>
      </div>
      <Card className="mt-5 p-5 sm:p-7">
        <h3 className="font-sans text-2xl font-semibold text-[#565656]">Conference sub-themes</h3>
        <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm leading-relaxed text-ink md:grid-cols-2">
          {conferenceBrochure.subThemes.map((theme) => (
            <li key={theme} className="border-l-2 border-accent-border pl-3">{theme}</li>
          ))}
        </ul>
      </Card>
    </ConferenceSection>
  );
}
