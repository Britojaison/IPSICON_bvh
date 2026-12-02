import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { conference } from "@/app/data/conference";
import { conferenceBrochure } from "@/app/data/conferenceBrochure";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { RegistrationButton } from "./RegistrationButton";
import { RegistrationCountdown } from "./RegistrationCountdown";
import { Card } from "./ui/card";

function RegistrationCard() {
  const { assets, brochure, contactAction, registration, showCountdown, venue } = conference;

  return (
    <aside aria-labelledby="hero-registration-heading" className="min-w-0">
      <Card className="h-full px-5 py-6 sm:p-7">
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-2.5">
          <AssetPlaceholder asset={assets.hospitalLogo} className="min-h-[6rem] rounded-lg border border-line bg-white p-3 sm:min-h-[7rem]" priority />
          <AssetPlaceholder asset={assets.conferenceLogo} className="min-h-[6rem] sm:min-h-[7rem]" showDimensions />
        </div>
        <h2 id="hero-registration-heading" className="mt-5 font-sans text-3xl font-semibold leading-tight text-[#565656]">
          Conference registration
        </h2>
        <div className="mt-4 flex gap-3 border-y border-line py-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-light-blue text-primary">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-sans text-xs font-semibold text-[#565656]">Venue</h3>
            <p className="mt-1 text-sm font-semibold leading-snug text-navy">{venue.name}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{venue.location}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-2.5">
          <RegistrationButton className="justify-between" pendingId="registration-pending" fallbackHref="#registration" />
          {!registration.url && <p id="registration-pending" className="text-xs leading-relaxed text-muted">{registration.pending}</p>}
          <DocumentDownload document={brochure} statusId="brochure-pending" className="w-full justify-between" />
          <a href={contactAction.href} className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-sm text-sm font-semibold text-primary underline underline-offset-4">
            {contactAction.label} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        {showCountdown && <RegistrationCountdown target={registration.countdownTarget} />}
      </Card>
    </aside>
  );
}

function AcademicPartners() {
  return (
    <section aria-labelledby="partners-heading" className="mt-5 rounded-2xl border border-line bg-white/80 px-5 py-4 sm:px-6">
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-[auto_repeat(2,minmax(0,1fr))] md:items-center">
        <h2 id="partners-heading" className="font-sans text-xs font-semibold tracking-[0.12em] text-[#565656] uppercase md:max-w-24">
          Academic partners
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 md:col-span-2 md:gap-6">
          {conference.partners.map(({ acronym, name, logo }) => (
            <li key={acronym} className="flex min-w-0 items-center gap-3 border-t border-line pt-3 sm:border-t-0 sm:pt-0 md:border-t-0 md:border-l md:pl-6">
              <AssetPlaceholder asset={logo} className="min-h-[3.5rem] w-[5.5rem] shrink-0 px-1 py-1 text-[0.625rem]" showDimensions />
              <p className="text-sm leading-snug font-medium text-navy">{name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HeroSection() {
  const { assets, dates, mmcAnnouncement, showMmcApproval, theme, themeLead, title, venue } = conference;

  return (
    <section id="home" tabIndex={-1} aria-labelledby="conference-heading" className="scroll-mt-24 bg-light-blue">
      <div className="bg-navy text-white">
        <div className="site-container flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-xs font-medium sm:text-sm">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4 text-blue-200" aria-hidden="true" />
            {dates.label}
          </span>
          <a href="#venue" className="inline-flex items-center gap-2 rounded-sm text-blue-100 underline-offset-4 hover:text-white hover:underline">
            <MapPin className="size-4" aria-hidden="true" />
            {venue.location}
          </a>
        </div>
      </div>
      <div className="site-container py-7 sm:py-9 lg:py-11">
        <Entrance className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.48fr)]">
          <div className="flex min-w-0 flex-col rounded-2xl border border-line bg-white px-5 pt-5 pb-5 shadow-card sm:px-7 sm:pt-6 lg:px-8">
            <div className="inline-flex items-center gap-2 self-start text-xs font-semibold text-primary sm:text-sm">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-cta" />
              {themeLead}
            </div>
            <h1 id="conference-heading" className="mt-2 font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.99] text-navy">
              {title}
            </h1>
            <p className="mt-3 max-w-[37rem] text-[clamp(1.05rem,2.2vw,1.5rem)] leading-snug font-medium text-primary">
              {theme}
            </p>
          <p className="mt-3 max-w-[37rem] border-l-2 border-cta pl-3 text-sm leading-relaxed text-ink">
            <strong className="text-navy">Focal theme</strong> {conferenceBrochure.focalTheme}
          </p>
            <div className="mt-5 flex flex-1 flex-col">
              <AssetPlaceholder
                asset={assets.heroBanner}
                className="aspect-[20/9] min-h-[9rem] w-full flex-1 sm:text-sm"
                showDimensions
              />
            </div>
          </div>
          <RegistrationCard />
        </Entrance>
        {showMmcApproval && (
          <p className="mt-5 rounded-xl border border-line bg-white px-5 py-3 text-center text-sm font-semibold text-primary">
            {mmcAnnouncement}
          </p>
        )}
        {!showMmcApproval && <p className="mt-4 text-sm font-medium text-primary">{conferenceBrochure.cmeNote}</p>}
        <AcademicPartners />
      </div>
    </section>
  );
}
