import { ArrowRight, ArrowUpRight, CalendarDays, Check, FileText, MapPin } from "lucide-react";
import { clientFeatures } from "@/app/data/clientConfirmations";
import { formatBrochureFee } from "@/app/data/conferenceBrochure";
import { registrationInfo, type RegistrationTier } from "@/app/data/registration";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { ConferenceSection } from "./ConferenceSection";
import { Entrance } from "./Entrance";
import { RegistrationButton } from "./RegistrationButton";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

function FeeComparison({ tiers, periods }: { tiers: readonly RegistrationTier[]; periods: readonly string[] }) {
  return (
    <section aria-labelledby="registration-fees-heading" className="mt-8">
      <h3 id="registration-fees-heading" className="mb-4 font-sans text-3xl font-semibold leading-tight text-[#565656]">Registration categories & fees</h3>
      <Card className="hidden overflow-hidden lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Delegate fee comparison in Indian rupees</caption>
          <thead className="border-b border-line bg-surface text-sm font-semibold text-navy">
            <tr>
              <th scope="col" className="w-[36%] px-5 py-4">Delegate category</th>
              {periods.map((period) => <th key={period} scope="col" className="px-4 py-4">{period}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {tiers.map(({ id, category, amounts }) => (
              <tr key={id}>
                <th scope="row" className="px-5 py-4 font-sans text-xl leading-tight font-semibold text-[#565656]">{category}</th>
                {amounts.map((amount, index) => (
                  <td key={periods[index]} className="px-4 py-4 text-sm font-semibold text-primary">{formatBrochureFee(amount)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {tiers.map(({ id, category, amounts }) => (
          <li key={id} className="min-w-0">
            <Card className="h-full overflow-hidden">
              <h4 className="border-b border-line bg-surface p-4 font-sans text-xl font-semibold leading-tight text-[#565656] sm:p-5">{category}</h4>
              <dl className="space-y-2.5 p-4 sm:p-5">
                {amounts.map((amount, index) => (
                  <div key={periods[index]} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                    <dt className="font-medium text-navy">{periods[index]}</dt>
                    <dd className="font-semibold text-primary">{formatBrochureFee(amount)}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RegistrationSection() {
  const { event, overview, portal, paymentQr, fees, feePeriods, inclusions, exclusions, studentProof, bank, abstracts } = registrationInfo;
  const { acknowledgementChannels, workshopSelectionInPortal, showPaymentQr, paymentPageUrl, abstractSubmission } = clientFeatures;
  const bankFields = [
    { label: "Account holder", value: bank.accountName },
    { label: "Current account number", value: bank.currentAccount },
    { label: "Bank and branch", value: bank.branch },
    { label: "IFSC", value: bank.ifsc },
  ];

  return (
    <ConferenceSection id="registration" title="Registration" description={overview}>
      <Entrance className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <Card className="flex flex-col items-start border-accent-border bg-light-blue p-5 sm:p-6">
          <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">{event.name} delegate registration</h3>
          <ul className="mt-4 mb-5 space-y-3 text-sm leading-relaxed text-ink">
            <li className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {event.dates}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{event.venue}<span className="block text-muted">{event.location}</span></span>
            </li>
            <li>Academic partners: {event.academicPartners.join(" and ")}</li>
          </ul>
          <RegistrationButton className="mt-auto" pendingId="delegate-registration-pending" />
          {!portal.url && <p id="delegate-registration-pending" className="mt-2 text-sm text-muted">{portal.pending}</p>}
          {workshopSelectionInPortal && <p className="mt-2 text-sm text-muted">Choose one of the three workshops in the registration portal.</p>}
          {acknowledgementChannels.length > 0 && (
            <p className="mt-2 text-sm text-muted">The registration provider sends acknowledgements via {acknowledgementChannels.join(", ")}.</p>
          )}
        </Card>
        <Card className="p-5 sm:p-6">
          <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">Bank details</h3>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            {bankFields.map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="font-semibold text-navy">{label}</dt>
                <dd className="mt-1 leading-relaxed wrap-anywhere text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          {showPaymentQr && (
            <div className="mt-4 border-t border-line pt-4">
              <p className="text-sm leading-relaxed text-muted">{paymentQr.pending}</p>
              <AssetPlaceholder asset={paymentQr.visual} className="mt-3 aspect-square w-full max-w-[13.75rem]" showDimensions />
            </div>
          )}
          {paymentPageUrl && (
            <Button asChild variant="outline" className="mt-4">
              <a href={paymentPageUrl} target="_blank" rel="noopener noreferrer">Open payment page <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          )}
        </Card>
      </Entrance>

      <FeeComparison tiers={fees} periods={feePeriods} />

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-2">
        <Card className="bg-surface p-5 sm:p-6">
          <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">What registration covers</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {inclusions.map((inclusion) => (
              <li key={inclusion} className="flex items-start gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {inclusion}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink">{exclusions}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{studentProof}</p>
          <Button asChild variant="outline" className="mt-5">
            <a href="#contact">Contact us about registration <ArrowRight aria-hidden="true" /></a>
          </Button>
        </Card>
        <Card className="p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-sans text-2xl font-semibold leading-tight text-[#565656]">
            <FileText className="size-5 shrink-0 text-primary" aria-hidden="true" />
            Abstract submission guidelines
          </h3>
          <p className="mt-3 text-sm font-semibold text-navy">Submit by {abstracts.deadline}.</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-primary">
            {abstracts.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ol>
          {abstractSubmission?.method === "email" && (
            <Button asChild variant="outline" className="mt-4">
              <a href={`mailto:${abstractSubmission.email}`}>Submit an abstract by email <ArrowRight aria-hidden="true" /></a>
            </Button>
          )}
          {abstractSubmission?.method === "external-portal" && (
            <Button asChild variant="outline" className="mt-4">
              <a href={abstractSubmission.url} target="_blank" rel="noopener noreferrer">Submit an abstract <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          )}
        </Card>
      </div>
    </ConferenceSection>
  );
}
