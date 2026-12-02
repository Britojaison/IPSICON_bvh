import { Clock3, Link2, Mail, MapPin, Phone } from "lucide-react";
import { enquiryTopics, galleryItems, secretariat, secretariatChannels, videoGalleryItems, type GalleryItem } from "@/app/data/contactFooter";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { EnquiryForm } from "./EnquiryForm";
import { Entrance } from "./Entrance";
import { Card } from "./ui/card";

function GalleryGrid({ items, className }: { items: readonly GalleryItem[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map(({ id, captionPlaceholder, categoryTag, placeholderLabel, dimensions: { width, height } }) => (
        <li key={id} className="min-w-0">
          <figure className="h-full overflow-hidden rounded-2xl border border-line bg-white">
            <div className="border-b border-line bg-surface p-3">
              <AssetPlaceholder
                asset={{ label: placeholderLabel, dimensions: `${width} × ${height}` }}
                style={{ aspectRatio: `${width} / ${height}` }}
                className="w-full"
                showDimensions
              />
            </div>
            <figcaption className="p-4">
              <span className="inline-block rounded-full bg-light-blue px-2.5 py-1 text-xs font-semibold text-primary">{categoryTag}</span>
              <p className="mt-2 text-sm leading-relaxed text-ink">{captionPlaceholder}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function ContactSection() {
  const contactDetails = [
    { label: "Venue address", text: secretariat.venueAddress, href: "#venue", icon: MapPin },
    ...secretariatChannels.map((channel) => ({ ...channel, icon: channel.id === "email" ? Mail : Phone })),
    { label: "Desk hours", text: secretariat.deskHours, href: null, icon: Clock3 },
    { label: "Social links", text: secretariat.socialLinksPlaceholder, href: null, icon: Link2 },
  ];

  return (
    <ConferenceSection id="contact" title="Contact the Secretariat" headingClassName="contact-heading" className="border-t border-accent-border bg-light-blue">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <Card className="p-5 sm:p-6">
          <h3 className="font-sans text-2xl font-semibold text-[#565656]">Conference secretariat</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{secretariat.organisation}</p>
          <address className="mt-5 not-italic">
            <dl className="divide-y divide-line border-y border-line">
              {contactDetails.map(({ label, text, href, icon: Icon }) => (
                <div key={label} className="py-3">
                  <dt className="flex items-center gap-3 text-sm font-semibold text-navy">
                    <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-0.5 pl-7 text-sm wrap-anywhere text-muted">
                    {href ? <a href={href} className="rounded-sm text-primary underline underline-offset-4">{text}</a> : text}
                  </dd>
                </div>
              ))}
            </dl>
          </address>
        </Card>
        <Card className="p-5 sm:p-6">
          <h3 className="mb-2 font-sans text-2xl font-semibold text-[#565656]">Conference enquiries</h3>
          <EnquiryForm topics={enquiryTopics} />
        </Card>
      </div>
      <section aria-labelledby="gallery-heading" className="mt-10 border-t border-accent-border pt-8 sm:mt-12">
        <h3 id="gallery-heading" className="mb-4 font-sans text-3xl font-semibold text-[#565656]">Conference & campus gallery</h3>
        <Entrance>
          <section aria-labelledby="photo-gallery-heading">
            <h4 id="photo-gallery-heading" className="mb-3 font-sans text-2xl font-semibold text-[#565656]">Photos</h4>
            <GalleryGrid items={galleryItems} className="lg:grid-cols-3" />
          </section>
          <section aria-labelledby="video-gallery-heading" className="mt-7">
            <h4 id="video-gallery-heading" className="mb-3 font-sans text-2xl font-semibold text-[#565656]">Videos</h4>
            <GalleryGrid items={videoGalleryItems} className="max-w-3xl" />
          </section>
        </Entrance>
      </section>
    </ConferenceSection>
  );
}
