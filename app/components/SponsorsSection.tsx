import { Check, Mail, Phone } from "lucide-react";
import { sponsorshipInfo } from "@/app/data/sponsors";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { Card } from "./ui/card";

const whySponsorHighlights = [
  {
    title: "Global Visibility & Credibility",
    detail: "Brand promotion through banners, social media, and professional conference materials in a healthcare setting.",
    iconSrc: "/01-global-analytics (1).svg",
  },
  {
    title: "Access to Healthcare Leaders",
    detail: "Direct networking opportunities with doctors, researchers, and key industry decision-makers.",
    iconSrc: "/02-hospital-care-team.svg",
  },
  {
    title: "Strategic Positioning",
    detail: "Establish your brand as a leader in integrative and future-ready healthcare innovation.",
    iconSrc: "/03-performance-growth.svg",
  },
] as const;

const additionalSponsorshipNotes = [
  "Stalls and partnership options are allocated on a first-come, first-served basis.",
  "Sponsorships once confirmed are non-transferable.",
  "The organizing committee reserves the right to modify the layout, dates, or venue in case of unavoidable circumstances.",
] as const;

const sponsorshipContacts = [
  { name: "Dr. Aleya Sanyal (Convener)", phone: "+91 9324892918", href: "tel:+919324892918" },
  { name: "Dr. Papiya Sanyal (Convener)", phone: "+91 9323079726", href: "tel:+919323079726" },
] as const;

const tierVisuals: Record<string, { eyebrow: string; eyebrowClass: string; cardClass: string }> = {
  platinum: {
    eyebrow: "PRINCIPAL PARTNER",
    eyebrowClass: "text-[#1d3e8b]",
    cardClass: "bg-[#FAF4ED] border border-[#f58634]/30 border-t-4 border-t-[#2664a8]",
  },
  gold: {
    eyebrow: "LEAD PARTNER",
    eyebrowClass: "text-[#2664a8]",
    cardClass: "bg-[#EEF2F7] border border-slate-200/90 border-t-4 border-t-[#2664a8]",
  },
  silver: {
    eyebrow: "SESSION PARTNER",
    eyebrowClass: "text-[#2664a8]",
    cardClass: "bg-[#EEF2F7] border border-slate-200/90 border-t-4 border-t-[#2664a8]",
  },
  bronze: {
    eyebrow: "SUPPORTER",
    eyebrowClass: "text-slate-600",
    cardClass: "bg-[#EEF2F7] border border-slate-200/90 border-t-4 border-t-[#2664a8]",
  },
};

export function SponsorsSection() {
  const { overview, brochure, tiers, logoSlots, exhibition } = sponsorshipInfo;

  return (
    <ConferenceSection
      id="sponsors"
      title="Sponsorship Information"
      description={overview}
      className="scroll-mt-24 border-y border-slate-200 bg-[#FFFFFF]"
    >
      {/* 4-Column Tier Cards */}
      <section aria-labelledby="sponsorship-tiers-heading">
        <h3 id="sponsorship-tiers-heading" className="mb-4 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
          Sponsorship Tiers
        </h3>
        <Entrance>
          <ul className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {tiers.map(({ id, name, investmentNote, benefits }) => {
              const visual = tierVisuals[id] ?? tierVisuals.bronze;
              return (
                <li key={id} className="min-w-0">
                  <Card
                    className={cn(
                      "flex h-full flex-col rounded-2xl p-4 shadow-none sm:p-6 lg:p-7",
                      visual.cardClass,
                    )}
                  >
                    <div>
                      <p className={cn("font-sans text-[10px] font-semibold tracking-[0.1em] uppercase sm:text-[11px] sm:tracking-[0.12em]", visual.eyebrowClass)}>
                        {visual.eyebrow}
                      </p>
                      <h4 className="mt-1 font-display text-[20px] leading-tight font-bold text-[#2664a8] sm:mt-1.5 sm:text-[26px]">
                        {name}
                      </h4>
                      <p className="mt-1 font-sans text-base font-bold tabular-nums text-[#1d3e8b] sm:text-lg">
                        {investmentNote}
                      </p>
                      <div className="my-3.5 border-t border-slate-300/60 sm:my-5" aria-hidden="true" />
                      {/* TODO: Replace key benefits with confirmed tier entitlements if updated */}
                      <p className="mb-2 font-sans text-[10px] font-semibold tracking-[0.08em] text-slate-500 uppercase sm:mb-2.5 sm:text-[11px] sm:tracking-[0.1em]">
                        Key Benefits
                      </p>
                      <ul className="space-y-2 font-sans text-[13px] leading-5 break-words text-[#000000] sm:space-y-3 sm:text-[15px] sm:leading-6">
                        {benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 sm:gap-2.5">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d3e8b] sm:mt-1 sm:h-4 sm:w-4" aria-hidden="true" />
                            <span className="min-w-0">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Entrance>
      </section>

      {/* Additional Notes, Contact Numbers & Download Sponsorship Brochure CTA */}
      <Card className="mt-8 border-slate-200 bg-white p-5 shadow-none sm:p-6">
        <div className="space-y-3">
          <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Sponsorship Notes &amp; Direct Contacts</h3>
          {/* TODO: Confirm final sponsorship terms if updated */}
          <ul className="list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-[#000000]">
            {additionalSponsorshipNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm">
            {sponsorshipContacts.map(({ name, phone, href }) => (
              <li key={phone} className="flex flex-wrap items-center gap-2">
                <Phone className="size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                <span className="font-medium text-[#000000]">{name}:</span>
                <a href={href} className="font-semibold text-[#195578] underline underline-offset-4">{phone}</a>
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-2">
              <Mail className="size-4 shrink-0 text-[#195578]" aria-hidden="true" />
              <span className="font-medium text-[#000000]">Email:</span>
              <a
                href="mailto:ipsicon.conference@bhaktivedantahospital.com"
                className="font-semibold break-all text-[#195578] underline underline-offset-4"
              >
                ipsicon.conference@bhaktivedantahospital.com
              </a>
            </li>
          </ul>
          <div className="pt-2">
            <DocumentDownload document={brochure} statusId="sponsorship-brochure-pending" className="bg-white shadow-none" />
          </div>
        </div>
      </Card>

      <section aria-labelledby="sponsor-partners-heading" className="mt-12">
        <h3 id="sponsor-partners-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Sponsor &amp; Partner</h3>
        <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">Partner names and logos will appear here as sponsorships are confirmed.</p>
        <div className="mt-5 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* TODO: Replace sponsor logo placeholders with confirmed partner logos */}
          <ul className="grid h-full grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
            {logoSlots.map(({ id, tierName, partnerNamePlaceholder, placeholderLabel }) => (
              <li key={id} className="min-w-0">
                <Card className="flex h-full flex-col border-[#E2E8F0] p-3.5 shadow-none sm:p-5">
                  <AssetPlaceholder
                    asset={{
                      label: placeholderLabel,
                      dimensions: "240 × 120",
                      src: "/image/logo.jpg",
                      alt: `${tierName} temporary logo`,
                      width: 350,
                      height: 350,
                    }}
                    className="mb-3 h-24 w-full overflow-hidden rounded-lg bg-[#F8FAFC] p-2 sm:mb-4 sm:h-28"
                    imageClassName="h-full w-full object-contain"
                  />
                  <p className="font-sans text-xs font-semibold text-[#172D65] sm:text-sm">{tierName}</p>
                  <p className="mt-0.5 font-sans text-xs text-[#000000] sm:mt-1 sm:text-sm">{partnerNamePlaceholder}</p>
                </Card>
              </li>
            ))}
          </ul>
          <section aria-labelledby="sponsor-exhibition-heading" className="flex flex-col lg:col-span-4">
            <Card className="flex h-full flex-col border-[#E2E8F0] p-6 md:p-7">
              <div>
                <h3 id="sponsor-exhibition-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">{exhibition.title}</h3>
                <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">{exhibition.description}</p>
              </div>
              {/* TODO: Replace with official exhibition layout / branding specification visual */}
              <div className="flex flex-1 items-center justify-center pt-4">
                <AssetPlaceholder
                  asset={{
                    label: exhibition.placeholderLabel,
                    dimensions: "600 × 320",
                    src: "/image/photo.jpg",
                    alt: "Exhibition stall and branding temporary image",
                    width: 720,
                    height: 360,
                  }}
                  className="mx-auto min-h-[150px] w-full max-w-[340px] overflow-hidden rounded-lg"
                  imageClassName="h-full w-full object-cover"
                />
              </div>
            </Card>
          </section>
        </div>

        {/* Why Partner with IPSICON? */}
        <div className="mt-10">
          <h4 className="font-display text-[20px] leading-[28px] font-bold text-[#2664a8] sm:text-[24px] sm:leading-[32px]">
            Why Partner with IPSICON?
          </h4>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {whySponsorHighlights.map(({ title, detail, iconSrc }) => (
              <li key={title} className="min-w-0">
                <Card className="flex h-full items-start gap-3.5 border-slate-200 bg-white p-5 shadow-none">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FA] p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={iconSrc} alt="" aria-hidden="true" className="h-full w-full object-contain" />
                  </span>
                  <div className="min-w-0">
                    <h5 className="font-sans text-base font-semibold text-[#000000]">{title}</h5>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-[#000000]">{detail}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ConferenceSection>
  );
}
