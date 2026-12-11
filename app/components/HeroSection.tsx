import Image from "next/image";
import { conference } from "@/app/data/conference";
import { conferenceBrochure } from "@/app/data/conferenceBrochure";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { DocumentDownload } from "./DocumentDownload";
import { Entrance } from "./Entrance";
import { RegistrationCountdown } from "./RegistrationCountdown";

export function HeroSection() {
  const { assets, brochure, registration, showCountdown, title } = conference;

  return (
    <section id="ipsicon-2027" aria-labelledby="conference-heading" className="relative scroll-mt-24 overflow-hidden bg-[#EAF5FA]">
      {/* TODO: Replace temporary banner.jpg with final approved hero banner */}
      <div className="relative flex min-h-[460px] flex-col justify-between py-10 sm:min-h-[500px] lg:min-h-[540px] lg:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {assets.heroBanner.src && (
            <Image
              src={assets.heroBanner.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-white/75 via-[#EAF5FA]/65 to-white/70" />
        </div>

        <div className="site-container relative z-10 flex flex-1 flex-col justify-between gap-6 md:gap-8">
          {/* Centered & slightly lowered: IPSICON 2027, Conference Title, unboxed CME/MMC lines & Download Brochure CTA */}
          <Entrance className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center space-y-5 pt-8 pb-6 text-center md:pt-12 md:pb-8">
            <div className="space-y-3">
              <p className="font-sans text-xs font-semibold tracking-[0.1em] text-[#172D65] uppercase sm:text-sm">
                Bhaktivedanta Hospital &amp; Research Institute, Mumbai
              </p>
              <h1 id="conference-heading" className="font-display text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.02] text-[#172D65]">
                {title}
              </h1>
              <h2 className="font-display text-[20px] leading-[28px] font-bold text-black sm:text-[24px] sm:leading-[32px]">
                {conferenceBrochure.title}
              </h2>
              <p className="font-sans text-[18px] leading-[28px] font-medium text-[#172D65]">
                Pre-Conference Workshops: <strong className="font-semibold">23rd January 2027</strong> · Main Conference: <strong className="font-semibold">24th January 2027</strong>
                <span className="mt-1 block">Conveners: Dr. Aleya Sanyal &amp; Dr. Papiya Sanyal</span>
              </p>
            </div>

            {/* Brochure Download CTA (TODO: verify final brochure PDF path in conference.ts) */}
            <div className="flex justify-center">
              <DocumentDownload document={brochure} statusId="brochure-pending" className="h-11 min-h-[44px]" />
            </div>

            {showCountdown && (
              <div className="w-full max-w-md">
                <RegistrationCountdown target={registration.countdownTarget} />
              </div>
            )}
          </Entrance>

          {/* Bottom-Right: Compact Academic Partner Logos without card wrapper */}
          {/* TODO: Replace with official IAHP and IAPC logo assets */}
          <div className="ml-auto flex flex-col items-end text-right">
            <h2 id="partners-heading" className="mb-2.5 font-sans text-xs font-semibold tracking-[0.12em] text-black uppercase">
              Academic partners
            </h2>
            <ul aria-labelledby="partners-heading" className="grid grid-cols-2 gap-4">
              {conference.partners.map(({ acronym, name, logo }) => (
                <li key={acronym} className="flex flex-col items-end gap-1.5">
                  <AssetPlaceholder
                    asset={logo}
                    className="h-14 w-[10.5rem] overflow-hidden rounded-lg bg-white/85 p-1.5"
                    imageClassName="h-full w-full object-contain"
                  />
                  <span className="max-w-[10.5rem] font-sans text-xs font-medium leading-snug text-black">
                    {name} ({acronym})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
