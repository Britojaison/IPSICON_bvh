import { ArrowRight, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { conference } from "@/app/data/conference";
import { enquiryTopics, galleryItems, secretariat, videoGalleryItems, type GalleryItem } from "@/app/data/contactFooter";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { EnquiryForm } from "./EnquiryForm";
import { Entrance } from "./Entrance";
import { Card } from "./ui/card";

const directContacts = [
  {
    id: "achyut-sankhe",
    name: "Mr. Achyut Sankhe",
    role: "Organizing Secretary",
    phone: "+91 9619470037",
    href: "tel:+919619470037",
  },
  {
    id: "aleya-sanyal",
    name: "Dr. Aleya Sanyal",
    role: "Convener",
    phone: "+91 9324892918",
    href: "tel:+919324892918",
  },
  {
    id: "papiya-sanyal",
    name: "Dr. Papiya Sanyal",
    role: "Convener",
    phone: "+91 9323079726",
    href: "tel:+919323079726",
  },
] as const;

function GalleryGrid({ items, className }: { items: readonly GalleryItem[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map(({ id, captionPlaceholder, categoryTag, placeholderLabel, dimensions: { width, height } }) => (
        <li key={id} className="min-w-0">
          <figure className="h-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-3">
              {/* TODO: Replace with approved post-event gallery media */}
              <AssetPlaceholder
                asset={{
                  label: placeholderLabel,
                  dimensions: `${width} × ${height}`,
                  src: "/image/photo.jpg",
                  alt: `${categoryTag} temporary gallery media`,
                  width: 720,
                  height: 360,
                }}
                style={{ aspectRatio: `${width} / ${height}` }}
                className="w-full overflow-hidden rounded-lg"
                imageClassName="h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-4">
              <span className="inline-block rounded-full bg-[#EAF5FA] px-2.5 py-1 font-sans text-xs font-semibold text-[#195578]">{categoryTag}</span>
              <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">{captionPlaceholder}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-slate-200 bg-[#FFFFFF] py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h2 id="contact-heading" className="contact-heading">
            Contact Us
          </h2>
        </header>

        {/* Top Row: 2 Equal Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Left Card: Conference Secretariat & Venue */}
          <Card className="flex h-full min-w-0 flex-col justify-between border-[#E2E8F0] bg-white p-6 md:p-7">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                Venue &amp; Secretariat
              </p>
              <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                Conference Secretariat &amp; Venue
              </h3>
              <p className="font-sans text-[16px] font-semibold leading-[26px] text-[#000000]">
                {secretariat.organisation}
              </p>
              <address className="font-sans text-[16px] font-normal leading-[26px] text-[#000000] not-italic">
                {conference.venue.street}, {conference.venue.location}
              </address>
            </div>
            <div className="mt-6 border-t border-[#E2E8F0] pt-4">
              <a
                href={conference.venue.mapUrl ?? "#venue"}
                target={conference.venue.mapUrl ? "_blank" : undefined}
                rel={conference.venue.mapUrl ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#195578] underline underline-offset-4"
              >
                View Venue &amp; Directions <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Card>

          {/* Right Card: Organizing Committee Contacts */}
          <Card className="flex h-full min-w-0 flex-col border-[#E2E8F0] bg-white p-6 md:p-7">
            <p className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
              <UserCheck className="size-3.5 shrink-0" aria-hidden="true" />
              Direct Contacts
            </p>
            <h3 className="mt-2 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
              Organizing Committee Contacts
            </h3>
            <ul className="mt-4 divide-y divide-[#E2E8F0]">
              {directContacts.map(({ id, name, role, phone, href }) => (
                <li key={id} className="min-w-0 py-3.5 first:pt-0 last:pb-0">
                  <p className="font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
                    {role}
                  </p>
                  <p className="mt-0.5 font-sans text-[16px] font-semibold leading-[26px] text-[#000000]">
                    {name}
                  </p>
                  <a
                    href={href}
                    className="mt-1 inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#195578] underline underline-offset-4"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Bottom Block: Centered Official Email & Enquiries Card */}
        <Card className="mx-auto mt-8 w-full max-w-3xl min-w-0 border-[#E2E8F0] bg-white p-6 md:p-8">
          <div className="border-b border-[#E2E8F0] pb-4">
            <p className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              Official Email &amp; Enquiries
            </p>
            <h3 className="mt-2 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
              Official Email &amp; Enquiries
            </h3>
            <a
              href="mailto:ipsicon.conference@bhaktivedantahospital.com"
              className="mt-2 inline-block min-w-0 font-sans text-sm font-semibold leading-snug break-all text-[#195578] underline underline-offset-4 sm:break-normal"
            >
              ipsicon.conference@bhaktivedantahospital.com
            </a>
          </div>
          <div className="mt-5">
            <EnquiryForm topics={enquiryTopics} />
          </div>
        </Card>

        {/* Post-Event Gallery Strip (TODO: activate with approved photos/videos after January 23-24, 2027) */}
        <section aria-labelledby="gallery-heading" className="mt-12 border-t border-[#E2E8F0] pt-8">
          <div className="mb-4">
            <h3 id="gallery-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
              Post-Event Gallery (January 23–24, 2027)
            </h3>
            <p className="mt-1 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
              Photo and video highlights will be published here once event media from January 23–24, 2027 is shared (TODO: replace placeholders with approved post-event media).
            </p>
          </div>
          <Entrance>
            <section aria-labelledby="photo-gallery-heading">
              <h4 id="photo-gallery-heading" className="mb-3 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Photos</h4>
              <GalleryGrid items={galleryItems} className="lg:grid-cols-3" />
            </section>
            <section aria-labelledby="video-gallery-heading" className="mt-7">
              <h4 id="video-gallery-heading" className="mb-3 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Videos</h4>
              <GalleryGrid items={videoGalleryItems} className="max-w-3xl" />
            </section>
          </Entrance>
        </section>
      </div>
    </section>
  );
}
