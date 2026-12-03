import { ArrowRight, ArrowUpRight, CalendarDays, Check, MapPin } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { registrationInfo } from "@/app/data/registration";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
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
    <ConferenceSection id="registration" title="Registration & Fee Matrix" description={overview} className="scroll-mt-24 bg-[#FFFFFF]">
      <Entrance className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <Card className="flex flex-col items-start border-slate-200 bg-white p-5 sm:p-6">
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
          <RegistrationButton className="mt-auto bg-[#F68B37] text-white hover:bg-[#F68B37]/90" pendingId="delegate-registration-pending" />
          {!portal.url && <p id="delegate-registration-pending" className="mt-2 font-sans text-xs text-[#000000]">{portal.pending}</p>}
          {workshopSelectionInPortal && <p className="mt-2 font-sans text-sm text-[#000000]">Choose one of the three workshops in the registration portal.</p>}
          {acknowledgementChannels.length > 0 && (
            <p className="mt-2 font-sans text-sm text-[#000000]">The registration provider sends acknowledgements via {acknowledgementChannels.join(", ")}.</p>
          )}
        </Card>

        <Card className="border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Bank Details &amp; Payment QR</h3>
          <div className="mt-4 grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_13.75rem]">
            <dl className="grid gap-3 font-sans text-sm">
              {bankFields.map(({ label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="font-semibold text-[#172D65]">{label}</dt>
                  <dd className="mt-0.5 leading-relaxed wrap-anywhere text-[#000000]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col items-start">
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
                <Button asChild variant="outline" className="mt-3 w-full">
                  <a href={paymentPageUrl} target="_blank" rel="noopener noreferrer">Open payment page <ArrowUpRight aria-hidden="true" /></a>
                </Button>
              )}
            </div>
          </div>
        </Card>
      </Entrance>

      <section aria-label="Conference and Workshop Fee Matrix" className="mt-10">
        <RegistrationFeeTabs tiers={fees} periods={feePeriods} />
      </section>

      <section aria-labelledby="registration-coverage-heading" className="mt-10 border-t border-slate-200 pt-8">
        <h3 id="registration-coverage-heading" className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
          What Registration Covers &amp; Eligibility
        </h3>
        <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-5 font-sans text-[16px] font-normal leading-[26px] text-[#000000] md:grid-cols-2">
          {inclusions.map((inclusion) => (
            <li key={inclusion} className="flex items-start gap-3">
              <Check className="mt-1 size-4 shrink-0 text-[#195578]" aria-hidden="true" />
              <span>{inclusion}</span>
            </li>
          ))}
        </ul>
        <hr className="my-6 border-t border-slate-200" />
        <div className="space-y-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
          <p><strong className="font-semibold text-[#172D65]">Exclusions:</strong> {exclusions}</p>
          <p><strong className="font-semibold text-[#172D65]">Student Bonafide / ID Requirement:</strong> {studentProof}</p>
        </div>
        <Button asChild variant="outline" className="mt-6 inline-flex items-center gap-2">
          <a href="#contact">Contact us about registration <ArrowRight aria-hidden="true" /></a>
        </Button>
      </section>
    </ConferenceSection>
  );
}
