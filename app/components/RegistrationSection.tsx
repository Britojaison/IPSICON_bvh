import { ArrowRight, ArrowUpRight, CalendarDays, Check, MapPin } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { registrationInfo } from "@/app/data/registration";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { CopyValueButton } from "./CopyValueButton";
import { Entrance } from "./Entrance";
import { RegistrationButton } from "./RegistrationButton";
import { RegistrationFeeTabs } from "./RegistrationFeeTabs";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function RegistrationSection() {
  const { event, overview, portal, fees, feePeriods, inclusions, exclusions, studentProof, bank } = registrationInfo;
  const { acknowledgementChannels, workshopSelectionInPortal, paymentPageUrl } = clientFeatures;
  const bankFields = [
    { label: "Account holder", value: bank.accountName },
    { label: "Current account number", value: bank.currentAccount },
    { label: "Bank and branch", value: bank.branch },
    { label: "IFSC", value: bank.ifsc },
  ];

  return (
    <>
      <section
        id="registration"
        aria-labelledby="registration-heading"
        className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-20"
      >
        <div className="site-container">
          <header className="mt-0 mb-10 pt-0">
            <h2 id="registration-heading" className="mt-0 pt-0 font-display text-[36px] font-bold leading-[40px] text-[#2664a8]">
              Registration &amp; Fee Matrix
            </h2>
            <p className="mt-3 max-w-3xl font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
              {overview}
            </p>
          </header>

          <Entrance className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
            <Card className="flex flex-col items-start border-slate-200 bg-white p-5 shadow-none sm:p-6">
              <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">{event.name} Delegate Registration</h3>
              <ul className="mt-4 mb-5 space-y-3 font-sans text-sm leading-relaxed text-[#000000]">
                <li className="flex items-start gap-2.5">
                  <CalendarDays className="mt-0.5 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                  {event.dates}
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
                  <span>{event.venue}<span className="block">{event.location}</span></span>
                </li>
                <li>Academic partners: {event.academicPartners.join(" and ")}</li>
              </ul>
              {/* TODO: Set external registration portal URL in clientConfirmations.ts */}
              <RegistrationButton className="mt-auto bg-[#F68B37] text-white shadow-none hover:bg-[#F68B37]/90" pendingId="delegate-registration-pending" />
              {!portal.url && <p id="delegate-registration-pending" className="mt-2 font-sans text-xs text-[#000000]">{portal.pending}</p>}
              {workshopSelectionInPortal && <p className="mt-2 font-sans text-sm text-[#000000]">Choose one of the three workshops in the registration portal.</p>}
              {acknowledgementChannels.length > 0 && (
                <p className="mt-2 font-sans text-sm text-[#000000]">The registration provider sends acknowledgements via {acknowledgementChannels.join(", ")}.</p>
              )}
            </Card>

            <Card className="border-slate-200 bg-white p-5 shadow-none sm:p-6">
              <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Payment Options: Bank Details &amp; QR</h3>
              <div className="mt-4 grid grid-cols-1 items-start gap-5 sm:grid-cols-[minmax(0,1fr)_13.75rem]">
                <dl className="grid gap-3 font-sans text-sm">
                  {bankFields.map(({ label, value }) => (
                    <div key={label} className="min-w-0 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-semibold text-[#172D65]">{label}</dt>
                        <CopyValueButton label={label} value={value} />
                      </div>
                      <dd className="mt-1 leading-relaxed break-words text-[#000000]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col items-start">
                  <p className="mb-2 font-sans text-xs font-semibold tracking-wider text-[#172D65] uppercase">
                    CME INCOME · TID: 62820073
                  </p>
                  <AssetPlaceholder
                    asset={{
                      label: "Static Payment QR Code",
                      dimensions: "103 × 112",
                      src: "/image/QR.png",
                      alt: "Static Payment QR Code for IPSICON 2027",
                      width: 103,
                      height: 112,
                    }}
                    className="w-full max-w-[11rem] rounded-lg border border-[#E2E8F0] bg-white p-3"
                    imageClassName="h-auto w-full object-contain"
                  />
                  {paymentPageUrl && (
                    <Button asChild variant="outline" className="mt-3 w-full shadow-none">
                      <a href={paymentPageUrl} target="_blank" rel="noopener noreferrer">Open payment page <ArrowUpRight aria-hidden="true" /></a>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </Entrance>
        </div>
      </section>

      {/* Full-Bleed Focal Blue Band: Registration Fees & Eligibility */}
      <section aria-label="Conference and Workshop Fee Matrix" className="w-full bg-[#235B9E] py-16 text-white md:py-20">
        <div className="site-container">
          <RegistrationFeeTabs tiers={fees} periods={feePeriods} />

          <section aria-labelledby="registration-coverage-heading" className="mt-12 border-t border-white/20 pt-12">
            <h3 id="registration-coverage-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#FFFFFF]">
              What Registration Covers &amp; Eligibility
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-5 font-sans text-[16px] font-normal leading-[26px] text-[#FFFFFF] md:grid-cols-2">
              {inclusions.map((inclusion) => (
                <li key={inclusion} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-[#FFFFFF]" aria-hidden="true" />
                  <span className="text-white/95">{inclusion}</span>
                </li>
              ))}
            </ul>
            <hr className="my-6 border-t border-white/20" />
            <div className="space-y-2 font-sans text-[16px] font-normal leading-[26px] text-white/90">
              <p><strong className="font-semibold text-[#FFFFFF]">Exclusions:</strong> {exclusions}</p>
              <p><strong className="font-semibold text-[#FFFFFF]">Student Bonafide / ID Requirement:</strong> {studentProof}</p>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 font-sans text-sm font-semibold text-[#FFFFFF] shadow-none transition-colors hover:bg-white/10"
            >
              Contact us about registration <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </section>
        </div>
      </section>
    </>
  );
}
