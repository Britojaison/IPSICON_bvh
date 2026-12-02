import { ArrowRight, CalendarDays, Check, GraduationCap, MapPin } from "lucide-react";
import { sponsorshipInfo, type SponsorLogoSlot } from "@/app/data/sponsors";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

function SponsorshipVisual({ placeholderLabel, dimensions }: Pick<SponsorLogoSlot, "placeholderLabel" | "dimensions">) {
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

export function SponsorsSection() {
  const { event, overview, brochure, tiers, logoSlots, exhibition } = sponsorshipInfo;
  const formUrl = clientFeatures.sponsorshipEnquiryUrl;
  const enquiryLink = formUrl
    ? { href: formUrl, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#contact" };

  return (
    <ConferenceSection
      id="sponsors"
      title="Sponsorship & Exhibition"
      description={overview}
      className="border-y border-line bg-surface"
    >
      <Card className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-accent-border bg-light-blue p-5 sm:p-6">
        <ul className="space-y-2 text-sm leading-relaxed text-ink">
          <li className="flex items-start gap-2.5">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="font-semibold text-navy">{event.name} · {event.dates}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{event.venue}, {event.location}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Academic partners: {event.academicPartners.join(" and ")}
          </li>
        </ul>
        <div className="flex min-w-0 flex-wrap items-start gap-2.5">
          <Button asChild size="lg" className="px-4">
            <a {...enquiryLink}>Inquire About Sponsorship <ArrowRight aria-hidden="true" /></a>
          </Button>
          {!formUrl && <DocumentDownload document={brochure} statusId="sponsorship-brochure-pending" className="max-w-full px-4 text-left" />}
        </div>
      </Card>

      <section aria-labelledby="sponsorship-tiers-heading" className="mt-9">
        <h3 id="sponsorship-tiers-heading" className="mb-4 font-sans text-3xl font-semibold leading-tight text-[#565656]">Sponsorship packages</h3>
        <Entrance>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map(({ id, name, tagline, investmentNote, highlighted, benefits }) => (
              <li key={id} className="min-w-0">
                <Card className={cn("flex h-full flex-col overflow-hidden", highlighted && "border-primary")}>
                  <div className={cn("border-b border-line p-4 sm:p-5", highlighted ? "bg-light-blue" : "bg-surface")}>
                    <h4 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">{name}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{tagline}</p>
                    <p className="mt-3 text-sm font-semibold text-primary">{investmentNote}</p>
                  </div>
                  <div className="flex flex-1 flex-col items-start p-4 sm:p-5">
                    <ul className="mb-4 space-y-2 text-sm leading-relaxed text-muted">
                      {benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="mt-auto max-w-full px-3 text-left">
                      <a {...enquiryLink} aria-label={`Discuss this package: ${name}`}>
                        Discuss this package <ArrowRight aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Entrance>
      </section>

      <div className="mt-9 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.56fr)]">
        <section aria-labelledby="sponsor-partners-heading">
          <h3 id="sponsor-partners-heading" className="font-sans text-3xl font-semibold leading-tight text-[#565656]">Sponsor & partner logos</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">Partner names and logos will appear here as sponsorships are confirmed.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {logoSlots.map(({ id, tierName, partnerNamePlaceholder, placeholderLabel, dimensions }) => (
              <li key={id} className="min-w-0">
                <Card className="h-full p-4">
                  <div className="mx-auto w-full max-w-60">
                    <SponsorshipVisual placeholderLabel={placeholderLabel} dimensions={dimensions} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-navy">{tierName}</p>
                  <p className="mt-1 text-sm text-muted">{partnerNamePlaceholder}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="sponsor-exhibition-heading">
          <Card className="p-5 sm:p-6">
            <h3 id="sponsor-exhibition-heading" className="font-sans text-2xl font-semibold leading-tight text-[#565656]">{exhibition.title}</h3>
            <p className="mt-2 mb-4 text-sm leading-relaxed text-muted">{exhibition.description}</p>
            <SponsorshipVisual placeholderLabel={exhibition.placeholderLabel} dimensions={exhibition.dimensions} />
          </Card>
        </section>
      </div>
    </ConferenceSection>
  );
}
