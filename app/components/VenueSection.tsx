import { ArrowUpRight, BedDouble, MapPin, Route } from "lucide-react";
import { conference } from "@/app/data/conference";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function VenueSection() {
  const { venue, assets } = conference;

  return (
    <ConferenceSection id="venue" title="Venue & Accommodation">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="grid gap-5">
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">{venue.name}</h3>
                <p className="mt-1.5 text-sm text-muted">{venue.street}, {venue.location}</p>
              </div>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <h3 className="flex items-center gap-2 font-sans text-xl font-semibold text-[#565656]"><Route className="size-5 text-primary" aria-hidden="true" /> Travel & access</h3>
              <dl className="mt-3 space-y-3">
                {venue.travel.map(({ label, detail }) => (
                  <div key={label}>
                    <dt className="text-sm font-semibold text-navy">{label}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-sans text-xl font-semibold text-[#565656]"><BedDouble className="size-5 text-primary" aria-hidden="true" /> Nearby accommodation</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-primary">
              {venue.accommodation.map(({ id, name, contactHref }) => (
                <li key={id}>
                  {clientFeatures.showHotelLinks && contactHref ? (
                    <a href={contactHref} className="rounded-sm text-primary underline underline-offset-4">{name}</a>
                  ) : name}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="grid gap-4">
          <AssetPlaceholder asset={assets.venueVisual} className="aspect-[3/2] w-full" showDimensions />
          {venue.mapUrl ? (
            <Button asChild variant="outline" className="justify-self-start">
              <a href={venue.mapUrl} target="_blank" rel="noopener noreferrer">Open venue map <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          ) : (
            <AssetPlaceholder asset={assets.map} className="aspect-[12/7] max-h-52 w-full" showDimensions />
          )}
        </div>
      </div>
    </ConferenceSection>
  );
}
