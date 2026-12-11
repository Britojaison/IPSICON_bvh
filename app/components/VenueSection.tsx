import { ArrowUpRight, BedDouble, Plane, TrainFront } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { conference } from "@/app/data/conference";
import { AccommodationSlider } from "./AccommodationImage";
import { ConferenceSection } from "./ConferenceSection";
import { Card } from "./ui/card";

// TODO: Confirm final exact street addresses with Secretariat.
const nearbyHotels = [
  {
    id: "gcc-hotel-club",
    name: "GCC Hotel & Club",
    slides: [
      { src: "/Accommodation/GCC Hotel & Club Mira Road.jpg", alt: "GCC Hotel & Club Mira Road exterior", badge: "Hotel" as const },
      { src: "/Accommodation/GCC Hotel & Club Room.jpg", alt: "GCC Hotel & Club guest room", badge: "Room" as const },
    ],
    address: "Mira Road East, Thane (details TBC)", // TODO: Confirm exact street address
  },
  {
    id: "iskcon-guest-house",
    name: "ISKCON Guest House",
    slides: [
      { src: "/Accommodation/Guest House ISKCON.jpg", alt: "ISKCON Guest House Mira Road exterior", badge: "Hotel" as const },
      { src: "/Accommodation/Guest House- ISKCON Mira Road  Room.jpg", alt: "ISKCON Guest House Mira Road room", badge: "Room" as const },
    ],
    address: "Mira Road East, Thane (details TBC)", // TODO: Confirm exact street address
  },
] as const;

export function VenueSection() {
  const { venue } = conference;

  return (
    <ConferenceSection id="venue" title="Venue & Nearby Accommodation" className="scroll-mt-24 bg-[#FFFFFF]">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Full Conference Secretariat / Venue Address & Map Placeholder */}
        <Card className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 border-t-4 border-t-[#1d3e8b] bg-[#EEF2F7] p-5 shadow-none sm:p-6 lg:col-span-5">
          <div>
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
          </div>

          <div className="mt-5">
            <div className="h-56 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-none sm:h-64">
              <iframe
                src="https://www.google.com/maps?q=Bhaktivedanta+Hospital+%26+Research+Institute,+Srishti+Complex,+Sector+1,+Bhaktivedanta+Swami+Marg,+Mira+Road+East,+Thane,+Maharashtra+401107&output=embed"
                title="Bhaktivedanta Hospital & Research Institute Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <a
              href={
                venue.mapUrl ??
                "https://www.google.com/maps/search/?api=1&query=Bhaktivedanta+Hospital+%26+Research+Institute,+Mira+Road+East,+Thane,+Maharashtra+401107"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#1d3e8b] underline underline-offset-4 transition-colors hover:text-[#f58634]"
            >
              Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Card>

        {/* Right: 2 Accommodation Cards with Image Sliders */}
        <div className="flex min-w-0 flex-col lg:col-span-7">
          <h3 className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold text-[#2664a8] sm:text-2xl">
            <BedDouble className="h-5 w-5 shrink-0 text-[#f58634]" aria-hidden="true" />
            Nearby Accommodation
          </h3>
          <ul className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            {nearbyHotels.map(({ id, name, slides, address }, index) => {
              const linkedHotel = venue.accommodation[index];
              return (
                <li key={id} className="min-w-0">
                  <Card className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 border-t-2 border-t-[#f58634] bg-[#FAF4ED] shadow-none">
                    <AccommodationSlider slides={slides} />

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h4 className="border-b border-slate-200/80 pb-2.5 font-display text-lg font-bold leading-snug text-[#2664a8]">
                        {clientFeatures.showHotelLinks && linkedHotel?.contactHref ? (
                          <a href={linkedHotel.contactHref} className="underline underline-offset-4 hover:text-[#f58634]">
                            {name}
                          </a>
                        ) : (
                          name
                        )}
                      </h4>

                      {/* TODO: Confirm final address */}
                      <dl className="pt-2.5 font-sans text-xs leading-5 text-slate-700">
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
