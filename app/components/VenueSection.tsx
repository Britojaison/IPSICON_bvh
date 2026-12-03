import { ArrowUpRight, BedDouble, MapPin, Route } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { conference } from "@/app/data/conference";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

const nearbyHotels = [
  {
    id: "nearby-hotel-1",
    name: "[Partner Hotel 1 — Name TBC]",
    tariff: "[Tariff TBC — TODO: confirm conference rate]",
    address: "[Address TBC — TODO: confirm Mira Road East hotel address]",
  },
  {
    id: "nearby-hotel-2",
    name: "[Partner Hotel 2 — Name TBC]",
    tariff: "[Tariff TBC — TODO: confirm conference rate]",
    address: "[Address TBC — TODO: confirm Mira Road East hotel address]",
  },
  {
    id: "nearby-hotel-3",
    name: "[Group Stay Option — Name TBC]",
    tariff: "[Tariff TBC — TODO: confirm conference rate]",
    address: "[Address TBC — TODO: confirm group stay address]",
  },
] as const;

export function VenueSection() {
  const { venue, assets } = conference;

  return (
    <ConferenceSection id="venue" title="Venue & Nearby Accommodation" className="scroll-mt-24 bg-[#FFFFFF]">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Full Conference Secretariat / Venue Address & Map */}
        <Card className="flex flex-col border-[#E2E8F0] p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-[#195578]" aria-hidden="true" />
            <div>
              <p className="font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
                Conference Secretariat &amp; Venue
              </p>
              <h3 className="mt-1 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">{venue.name}</h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#000000]">
                {venue.street}, {venue.location}
              </p>
            </div>
          </div>

          <dl className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 font-sans text-sm leading-relaxed text-[#000000]">
            {venue.travel.map(({ label, detail }) => (
              <div key={label} className="flex items-start gap-2">
                <Route className="mt-0.5 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                <div>
                  <dt className="inline font-semibold text-[#172D65]">{label}:</dt>{" "}
                  <dd className="inline">{detail}</dd>
                </div>
              </div>
            ))}
          </dl>

          {/* TODO: Replace with interactive Google Map embed / exact coordinates once confirmed */}
          <div className="mt-5 border-t border-[#E2E8F0] pt-5">
            {venue.mapUrl ? (
              <Button asChild variant="outline">
                <a href={venue.mapUrl} target="_blank" rel="noopener noreferrer">Open Google Map <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            ) : (
              <AssetPlaceholder
                asset={{
                  label: "[Google Map Embed Placeholder — TODO: Add exact coordinates]",
                  dimensions: assets.map.dimensions,
                  src: "/image/photo.jpg",
                  alt: "Venue map temporary image",
                  width: 720,
                  height: 360,
                }}
                className="aspect-[12/7] w-full overflow-hidden rounded-lg"
                imageClassName="h-full w-full object-cover"
              />
            )}
          </div>
        </Card>

        {/* Right: Compact Hotel Cards for Nearby Accommodation */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2">
            <BedDouble className="size-5 text-[#195578]" aria-hidden="true" />
            <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Nearby Accommodation</h3>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyHotels.map(({ id, name, tariff, address }, index) => {
              const linkedHotel = venue.accommodation[index];
              return (
                <li key={id} className="min-w-0">
                  <Card className="flex h-full flex-col overflow-hidden border-[#E2E8F0]">
                    {/* TODO: Replace temporary photo.jpg with client-supplied hotel photo */}
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-3">
                      <AssetPlaceholder
                        asset={{
                          label: "[Hotel Photo Placeholder]",
                          dimensions: "720 × 360",
                          src: "/image/photo.jpg",
                          alt: `${name} temporary photo`,
                          width: 720,
                          height: 360,
                        }}
                        className="aspect-[16/10] w-full overflow-hidden rounded-lg"
                        imageClassName="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="font-sans text-base font-semibold leading-snug text-[#000000]">
                        {clientFeatures.showHotelLinks && linkedHotel?.contactHref ? (
                          <a href={linkedHotel.contactHref} className="text-[#195578] underline underline-offset-4">{name}</a>
                        ) : name}
                      </h4>
                      <dl className="mt-2.5 space-y-1.5 font-sans text-xs leading-relaxed text-[#000000]">
                        <div>
                          <dt className="inline font-semibold text-[#172D65]">Tariff:</dt>{" "}
                          <dd className="inline">{tariff}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#172D65]">Address:</dt>{" "}
                          <dd className="inline">{address}</dd>
                        </div>
                      </dl>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </ConferenceSection>
  );
}
