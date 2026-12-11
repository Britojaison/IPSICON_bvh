"use client";

import { conferenceBrochure, formatBrochureFee } from "@/app/data/conferenceBrochure";
import type { RegistrationTier } from "@/app/data/registration";
import { Card } from "./ui/card";
import { Tabs } from "./ui/tabs";

const feeTabs = [
  { id: "conference", label: "Conference Registration Fees" },
  { id: "workshops", label: "Workshop Fees (23 Jan 2027)" },
] as const;

export function RegistrationFeeTabs({
  tiers,
  periods,
}: {
  tiers: readonly RegistrationTier[];
  periods: readonly string[];
}) {
  return (
    <Tabs label="Registration fee categories" tabs={feeTabs} variant="editorial" onDarkSurface>
      {(tabId) => {
        if (tabId === "workshops") {
          return (
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-[#E2E8F0] p-5 shadow-none sm:p-6">
                <p className="font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
                  Indian Participants
                </p>
                <p className="mt-2 font-sans text-3xl font-bold text-[#172D65]">
                  {formatBrochureFee(conferenceBrochure.workshops.indianFee)}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#000000]">
                  Pre-Conference Workshop on 23rd January 2027 ({conferenceBrochure.workshops.time}). Includes applicable taxes and charges.
                </p>
              </Card>
              <Card className="border-[#E2E8F0] p-5 shadow-none sm:p-6">
                <p className="font-sans text-xs font-semibold tracking-wider text-[#195578] uppercase">
                  International Participants
                </p>
                <p className="mt-2 font-sans text-3xl font-bold text-[#172D65]">
                  {formatBrochureFee(conferenceBrochure.workshops.internationalFee)}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#000000]">
                  Pre-Conference Workshop on 23rd January 2027 ({conferenceBrochure.workshops.time}). Workshop selections are final and non-exchangeable.
                </p>
              </Card>
            </div>
          );
        }

        return (
          <>
            <Card className="hidden overflow-hidden rounded-2xl border border-white/20 bg-[#FFFFFF] shadow-none lg:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Delegate fee comparison in Indian rupees</caption>
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-sm font-semibold text-[#172D65]">
                  <tr>
                    <th scope="col" className="w-[36%] px-5 py-4">Delegate category</th>
                    {periods.map((period) => <th key={period} scope="col" className="px-4 py-4">{period}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {tiers.map(({ id, category, amounts }) => (
                    <tr key={id}>
                      <th scope="row" className="px-5 py-4 font-sans text-lg font-semibold leading-tight text-[#000000]">{category}</th>
                      {amounts.map((amount, index) => (
                        <td key={periods[index]} className="px-4 py-4 font-sans text-sm font-semibold text-[#195578]">{formatBrochureFee(amount)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {tiers.map(({ id, category, amounts }) => (
                <li key={id} className="min-w-0">
                  <Card className="h-full overflow-hidden border-[#E2E8F0]">
                    <h4 className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 font-sans text-lg font-semibold leading-tight text-[#000000] sm:p-5">{category}</h4>
                    <dl className="space-y-2.5 p-4 sm:p-5">
                      {amounts.map((amount, index) => (
                        <div key={periods[index]} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                          <dt className="font-medium text-[#172D65]">{periods[index]}</dt>
                          <dd className="font-semibold text-[#195578]">{formatBrochureFee(amount)}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>
                </li>
              ))}
            </ul>
          </>
        );
      }}
    </Tabs>
  );
}
