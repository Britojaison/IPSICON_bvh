import Image from "next/image";
import { conference } from "@/app/data/conference";
import { conferenceBrochure } from "@/app/data/conferenceBrochure";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { RegistrationCountdown } from "./RegistrationCountdown";

export function HeroSection() {
  const { assets, brochure, registration, showCountdown, title } = conference;

  return (
    <section id="ipsicon-2027" aria-labelledby="conference-heading" className="relative scroll-mt-24 overflow-hidden bg-[#EAF5FA]">
      <div className="relative flex min-h-[520px] flex-col justify-between py-10 sm:min-h-[580px] lg:min-h-[640px] lg:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {assets.heroBanner.src && (
            <Image
              src={assets.heroBanner.src}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F1E46]/35 via-[#172D65]/25 to-[#0F1E46]/35" />
        </div>

        <div className="site-container relative z-10 flex flex-1 flex-col justify-between gap-6 md:gap-8">
          {/* Centered: IPSICON 2027, Conference Title, Dates, Conveners & Download Brochure CTA */}
          <Entrance className="mx-auto my-auto flex max-w-4xl flex-col items-center justify-center space-y-5 pt-10 pb-8 text-center md:pt-14 md:pb-10">
            <div className="space-y-3 sm:space-y-4">
              <p className="font-sans text-xs font-semibold tracking-[0.1em] text-white/90 uppercase sm:text-sm">
                Bhaktivedanta Hospital &amp; Research Institute, Mumbai
              </p>
              <h1 id="conference-heading" className="font-display text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.05] !text-[#60a5fa]">
                {title}
              </h1>
              <h2 className="font-display text-[20px] leading-relaxed font-bold !text-white sm:text-[24px] sm:leading-[34px]">
                {conferenceBrochure.title}
              </h2>
              <p className="font-sans text-[18px] leading-relaxed font-medium text-white/95">
                Pre-Conference Workshops: <strong className="font-semibold text-white">23rd January 2027</strong> · Main Conference: <strong className="font-semibold text-white">24th January 2027</strong>
                <span className="mt-1.5 block">Conveners: Dr. Aleya Sanyal &amp; Dr. Papiya Sanyal</span>
              </p>
            </div>

            {/* Brochure Download CTA (TODO: verify final brochure PDF path in conference.ts) */}
            <div className="flex justify-center pt-2">
              <DocumentDownload document={brochure} statusId="brochure-pending" className="h-11 min-h-[44px] bg-white text-[#172D65] hover:bg-white/90" />
            </div>

            {showCountdown && (
              <div className="w-full max-w-md">
                <RegistrationCountdown target={registration.countdownTarget} />
              </div>
            )}
          </Entrance>
        </div>
      </div>
    </section>
  );
}
