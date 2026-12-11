import { Camera, CheckCircle2 } from "lucide-react";
import { conference } from "@/app/data/conference";
import { galleryItems, secretariat, videoGalleryItems, type GalleryItem } from "@/app/data/contactFooter";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { EnquiryForm } from "./EnquiryForm";
import { Entrance } from "./Entrance";

// TODO: Set to true after January 23–24, 2027 once approved post-event media is ready.
const showPostEventGallery = false;

const conferenceGuidance = [
  "Reach out for assistance with individual or institutional conference registration and fee slab queries.",
  "Get information on the Pre-Conference Workshops scheduled for 23 January 2027 (2:00 PM – 5:00 PM).",
  "Connect with the Scientific Committee regarding abstract and oral paper submissions (deadline: 15 December 2026).",
  "Coordinate group delegations, exhibition stalls, or sponsorship enquiries directly with the Secretariat.",
] as const;

function GalleryGrid({ items, className }: { items: readonly GalleryItem[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4", className)}>
      {items.map(({ id, captionPlaceholder, categoryTag, placeholderLabel, dimensions: { width, height } }) => (
        <li key={id} className="min-w-0">
          <figure className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-none">
            <div className="border-b border-slate-200 bg-[#F8FAFC] p-2 sm:p-3">
              {/* TODO: Replace with approved post-event gallery media */}
              <AssetPlaceholder
                asset={{
                  label: placeholderLabel,
                  dimensions: `${width} × ${height}`,
                  src: "/image/photo.jpg",
                  alt: `${categoryTag} post-event gallery preview`,
                  width,
                  height,
                }}
                style={{ aspectRatio: `${width} / ${height}` }}
                className="w-full overflow-hidden rounded-lg"
                imageClassName="h-full w-full object-cover"
                showDimensions
              />
            </div>
            <figcaption className="p-3 sm:p-4">
              <span className="inline-block rounded-full bg-[#EAF5FA] px-2 py-0.5 font-sans text-[11px] font-semibold text-[#195578] sm:px-2.5 sm:py-1 sm:text-xs">{categoryTag}</span>
              <p className="mt-1.5 font-sans text-[13px] leading-5 font-normal break-words text-[#000000] sm:mt-2 sm:text-[16px] sm:leading-[26px]">{captionPlaceholder}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function ContactSection() {
  return (
    <>
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full scroll-mt-24 border-t border-white/15 bg-[#235B9E] py-16 text-white md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mt-0 mb-10 pt-0">
          <h2 id="contact-heading" className="contact-heading mt-0 pt-0 !text-[#FFFFFF]">
            Contact Us
          </h2>
        </header>

        {/* Two-Column Contact Us Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Warm Contact Box + Guidance Bullet Points */}
          <div className="lg:col-span-6">
            {/* Top Block: Secretariat & Organizing Committee Card */}
            {/* TODO: Replace or update with any additional client-supplied secretariat desk details */}
            <div className="rounded-2xl border border-white/20 bg-[#FAF4ED] p-6 shadow-none md:p-7">
              <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                Contact — IPSICON 2027 Secretariat &amp; Organizing Committee
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 font-sans text-[16px] font-normal leading-[26px] text-[#000000] marker:text-[#195578]">
                <li>
                  <strong className="font-semibold text-[#172D65]">Organizing Secretary:</strong> Mr. Achyut Sankhe (
                  <a href="tel:+919619470037" className="text-[#195578] underline underline-offset-4">+91 9619470037</a>)
                </li>
                <li>
                  <strong className="font-semibold text-[#172D65]">Conveners:</strong> Dr. Aleya Sanyal (
                  <a href="tel:+919324892918" className="text-[#195578] underline underline-offset-4">+91 9324892918</a>), Dr. Papiya Sanyal (
                  <a href="tel:+919323079726" className="text-[#195578] underline underline-offset-4">+91 9323079726</a>)
                </li>
                <li>
                  <strong className="font-semibold text-[#172D65]">Enquiry Email:</strong>{" "}
                  <a
                    href="mailto:ipsicon.conference@bhaktivedantahospital.com"
                    className="break-all text-[#195578] underline underline-offset-4 sm:break-normal"
                  >
                    ipsicon.conference@bhaktivedantahospital.com
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-[#172D65]">Venue:</strong> {secretariat.organisation}, {conference.venue.street}, {conference.venue.location}
                </li>
              </ul>
            </div>

            {/* Bottom Block: Guidance Bullet Points */}
            <ul className="mt-6 space-y-3 border-t border-white/20 pt-6">
              {conferenceGuidance.map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-[16px] font-normal leading-[26px] text-white/95">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-[#f58634]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Enquiry Form Card */}
          <div className="rounded-2xl border border-white/20 bg-[#EEF2F7] p-6 shadow-none md:p-8 lg:col-span-6">
            <h3 className="mb-5 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
              Send an Enquiry
            </h3>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>

    {/* Post-Event Gallery Strip (hidden before the event; enable via showPostEventGallery) */}
    {showPostEventGallery && (
      <section aria-labelledby="gallery-heading" className="w-full border-t border-slate-200 bg-[#FFFFFF] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          {/* TODO: Replace with approved gallery icon/asset if needed */}
          <h3 id="gallery-heading" className="mt-0 flex items-center gap-3 pt-0 font-display text-[26px] leading-tight font-bold text-[#2664a8] sm:text-[36px] sm:leading-[40px]">
            <Camera className="h-6 w-6 shrink-0 text-[#f58634] sm:h-7 sm:w-7" aria-hidden="true" />
            <span>Post-Event Gallery (January 23–24, 2027)</span>
          </h3>
          <p className="mt-3 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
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
      </div>
    </section>
    )}
    </>
  );
}
