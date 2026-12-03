import { clientConfirmations, type ConfirmationStatus } from "@/app/data/clientConfirmations";

const statusLabels: Record<ConfirmationStatus, string> = {
  "pending-confirmation": "Pending confirmation",
  "confirmed-external": "Confirmed external",
  deferred: "Deferred",
};

export function ClientConfirmationTracker() {
  return (
    <aside aria-labelledby="client-confirmation-heading" className="border-t border-line bg-surface py-8">
      <details className="site-container rounded-2xl border border-line bg-white">
        <summary className="cursor-pointer rounded-2xl px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-6">
          <span id="client-confirmation-heading" className="ml-2 font-display text-2xl text-navy">
            Client Confirmation Tracker
          </span>
        </summary>
        <div className="border-t border-line px-5 py-5 sm:px-6">
          <p className="mb-4 text-sm font-medium text-primary">Internal scope review</p>
          <ol className="grid gap-3 md:grid-cols-2">
            {Object.entries(clientConfirmations).map(([id, { label, status, options, defaultBehaviorNote, openDecision }]) => (
              <li key={id} className="min-w-0 rounded-xl border border-line bg-surface p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-sans text-xl font-semibold text-[#000000]">{label}</h3>
                  <span className="rounded-full bg-light-blue px-2.5 py-1 text-xs font-semibold text-primary">{statusLabels[status]}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                  {options.map((option) => <li key={option}>{option}</li>)}
                </ul>
                <p className="mt-3 text-sm leading-relaxed text-ink"><strong>Decision for review</strong> {openDecision}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted"><strong>Default behavior</strong> {defaultBehaviorNote}</p>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </aside>
  );
}
