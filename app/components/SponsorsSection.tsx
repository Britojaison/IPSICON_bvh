import { Award, Check, Handshake, Phone, Users } from "lucide-react";
import { sponsorshipInfo } from "@/app/data/sponsors";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { Card } from "./ui/card";

const whySponsorHighlights = [
  {
    title: "Targeted Healthcare Audience",
    detail: "Connect directly with clinicians, psychiatrists, psychologists, palliative care specialists, and hospital leaders.",
    icon: Users,
  },
  {
    title: "Institutional Credibility",
    detail: "Align your organization with Bhaktivedanta Hospital & Research Institute, IAHP, and IAPC.",
    icon: Award,
  },
  {
    title: "On-Site & Academic Engagement",
    detail: "Showcase solutions at scientific sessions, pre-conference workshops, and exhibition areas.",
    icon: Handshake,
  },
] as const;

const sponsorshipContacts = [
  { name: "Mr. Achyut Sankhe (Organizing Secretary)", phone: "+91 9619470037", href: "tel:+919619470037" },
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
      title="Sponsorship Opportunities"
      description={overview}
      className="scroll-mt-24 border-y border-slate-200 bg-[#FFFFFF]"
    >
      {/* Why Sponsor IPSICON 2027? */}
      <section aria-labelledby="why-sponsor-heading">
        <h3 id="why-sponsor-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
          Why Sponsor IPSICON 2027?
        </h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {whySponsorHighlights.map(({ title, detail, icon: Icon }) => (
            <li key={title} className="min-w-0">
              <Card className="flex h-full items-start gap-3.5 border-slate-200 bg-white p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FA] text-[#195578]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="font-sans text-base font-semibold text-[#000000]">{title}</h4>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-[#000000]">{detail}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* 4-Column Tier Cards */}
      <section aria-labelledby="sponsorship-tiers-heading" className="mt-12">
        <h3 id="sponsorship-tiers-heading" className="mb-4 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
          Sponsorship Tiers (Placeholder)
        </h3>
        <Entrance>
          <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {tiers.map(({ id, name, tagline, investmentNote, benefits }) => {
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
                      <p className="mt-2 font-sans text-[13px] leading-5 text-slate-700 sm:mt-3 sm:text-[15px] sm:leading-6">{tagline}</p>
                      <div className="my-3.5 border-t border-slate-300/60 sm:my-5" aria-hidden="true" />
                      {/* TODO: Replace placeholder key benefits with confirmed tier entitlements */}
                      <p className="mb-2 font-sans text-[10px] font-semibold tracking-[0.08em] text-slate-500 uppercase sm:mb-2.5 sm:text-[11px] sm:tracking-[0.1em]">
                        Key Benefits (Placeholder)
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
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-3">
            <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Sponsorship Notes &amp; Direct Contacts</h3>
            {/* TODO: Replace additional notes placeholder with final sponsorship terms */}
            <p className="rounded-lg border border-dashed border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm leading-relaxed text-[#000000]">
              [Additional Notes Placeholder: Custom co-sponsorships, academic session grants, and exhibition stall allocations can be tailored upon request. TODO: confirm final sponsorship terms.]
            </p>
            {/* TODO: Confirm final sponsorship contact persons and phone numbers */}
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm">
              {sponsorshipContacts.map(({ name, phone, href }) => (
                <li key={phone} className="flex flex-wrap items-center gap-2">
                  <Phone className="size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                  <span className="font-medium text-[#000000]">{name}:</span>
                  <a href={href} className="font-semibold text-[#195578] underline underline-offset-4">{phone}</a>
                  <span className="text-xs text-slate-500">(Contact Number Placeholder)</span>
                </li>
              ))}
            </ul>
          </div>
          {/* TODO: Place finalized Sponsorship Brochure PDF under public/ and set sponsorshipInfo.brochure.path */}
          <div className="flex flex-wrap items-start gap-3 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-3.5">
            <DocumentDownload document={brochure} statusId="sponsorship-brochure-pending" className="bg-white shadow-none" />
          </div>
        </div>
      </Card>

      <section aria-labelledby="sponsor-partners-heading" className="mt-12">
        <h3 id="sponsor-partners-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Sponsor &amp; Partner Logos</h3>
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
      </section>
    </ConferenceSection>
  );
}
