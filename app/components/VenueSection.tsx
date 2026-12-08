import { ArrowUpRight, BedDouble, Building2, MapPin, Plane, TrainFront } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { conference } from "@/app/data/conference";
import { ConferenceSection } from "./ConferenceSection";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

// TODO: Confirm partner hotel names, conference tariffs, and exact addresses with Secretariat.
const nearbyHotels = [
  {
    id: "nearby-hotel-1",
    name: "Partner Hotel 1",
    tariff: "TBC (conference rate)",
    address: "Mira Road East details TBC",
  },
  {
    id: "nearby-hotel-2",
    name: "Partner Hotel 2",
    tariff: "TBC (conference rate)",
    address: "Mira Road East details TBC",
  },
  {
    id: "nearby-hotel-3",
    name: "Group Stay Option",
    tariff: "TBC (conference rate)",
    address: "Group stay details TBC",
  },
] as const;

export function VenueSection() {
  const { venue } = conference;

  return (
    <ConferenceSection id="venue" title="Venue & Nearby Accommodation" className="scroll-mt-24 bg-[#FFFFFF]">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Full Conference Secretariat / Venue Address & Map Placeholder */}
        <Card className="flex min-w-0 flex-col rounded-2xl border border-slate-200/90 border-t-4 border-t-[#1d3e8b] bg-[#EEF2F7] p-5 shadow-none sm:p-6 lg:col-span-5">
          <p className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#1d3e8b] uppercase">
            Conference Secretariat &amp; Venue
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#2664a8]">{venue.name}</h3>
          <p className="mt-2.5 font-sans text-[15px] leading-6 text-[#000000]">
            {venue.street}, {venue.location}
          </p>

          <div className="my-4 border-t border-slate-300/70" aria-hidden="true" />

          <dl className="space-y-3 font-sans text-sm leading-6 text-slate-700">
            {venue.travel.map(({ label, detail }) => {
              const TravelIcon = label.toLowerCase().includes("airport") ? Plane : TrainFront;
              return (
                <div key={label} className="flex items-start gap-2.5">
                  <TravelIcon className="mt-1 h-4 w-4 shrink-0 text-[#1d3e8b]" aria-hidden="true" />
                  <div>
                    <dt className="inline font-semibold text-[#172D65]">{label}:</dt>{" "}
                    <dd className="inline">{detail}</dd>
                  </div>
                </div>
              );
            })}
          </dl>

          {/* TODO: Replace with interactive Google Map embed / exact coordinates or campus photo once confirmed */}
          {venue.mapUrl ? (
            <div className="mt-5">
              <Button asChild variant="outline">
                <a href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
                  Open Google Map <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          ) : (
            <div
              role="img"
              aria-label="Venue Placeholder"
              className="mt-5 flex h-44 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-[#FFFFFF] px-4 text-center"
            >
              <MapPin className="h-5 w-5 text-[#2664a8]" aria-hidden="true" />
              <span className="font-sans text-sm font-semibold text-[#2664a8]">
                Venue Placeholder
              </span>
              <span className="font-sans text-xs text-slate-500">
                TODO: Add venue map/photo
              </span>
            </div>
          )}
        </Card>

        {/* Right: 3-Card Row for Nearby Accommodation */}
        <div className="min-w-0 lg:col-span-7">
          <h3 className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-[#2664a8] sm:text-2xl">
            <BedDouble className="h-5 w-5 shrink-0 text-[#f58634]" aria-hidden="true" />
            Nearby Accommodation
          </h3>
          <ul className="grid auto-rows-fr grid-cols-2 items-stretch gap-3 sm:grid-cols-3 sm:gap-4">
            {nearbyHotels.map(({ id, name, tariff, address }, index) => {
              const linkedHotel = venue.accommodation[index];
              return (
                <li key={id} className="min-w-0">
                  <Card className="flex h-full flex-col rounded-2xl border border-slate-200/90 border-t-2 border-t-[#f58634] bg-[#FAF4ED] p-4 shadow-none">
                    {/* TODO: Replace with client-supplied hotel photo */}
                    <div
                      role="img"
                      aria-label={`${name} placeholder`}
                      className="mb-3.5 flex h-28 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-[#FFFFFF] px-2 text-center"
                    >
                      <Building2 className="h-4 w-4 text-[#2664a8]" aria-hidden="true" />
                      <span className="font-sans text-xs font-semibold text-[#2664a8]">
                        Hotel Placeholder
                      </span>
                      <span className="font-sans text-[11px] text-slate-500">
                        TODO: Hotel image
                      </span>
                    </div>

                    <h4 className="mb-2.5 font-display text-base font-bold leading-snug text-[#2664a8]">
                      {clientFeatures.showHotelLinks && linkedHotel?.contactHref ? (
                        <a href={linkedHotel.contactHref} className="underline underline-offset-4 hover:text-[#f58634]">
                          {name}
                        </a>
                      ) : (
                        name
                      )}
                    </h4>

                    {/* TODO: Confirm final tariffs and addresses */}
                    <dl className="mt-auto space-y-1 border-t border-slate-200/80 pt-2.5 font-sans text-xs leading-5 text-slate-700">
                      <div>
                        <dt className="inline font-semibold text-[#172D65]">Tariff:</dt>{" "}
                        <dd className="inline">{tariff}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#172D65]">Address:</dt>{" "}
                        <dd className="inline">{address}</dd>
                      </div>
                    </dl>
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
