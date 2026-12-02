import { CalendarDays } from "lucide-react";
import { footerColumns, footerInfo, secretariat, secretariatChannels } from "@/app/data/contactFooter";
import { AssetPlaceholder } from "./AssetPlaceholder";

export function SiteFooter() {
  const { dates, title, logo, academicPartners, copyright, disclaimer } = footerInfo;

  return (
    <footer className="border-t border-line bg-surface">
      <div className="site-container grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.95fr] lg:py-12">
        <div>
          <AssetPlaceholder asset={logo} className="w-full max-w-64 justify-start" />
          <p className="mt-3 font-display text-3xl text-navy">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">Hosted by {secretariat.organisation}.</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-muted">
            <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {dates}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">Academic partners: {academicPartners.join(" and ")}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="font-sans text-xl font-semibold text-[#565656]">{footerColumns.quickLinks.heading}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 text-sm">
            {footerColumns.quickLinks.links.map(({ href, label }) => (
              <li key={href}><a href={href} className="inline-flex min-h-10 items-center rounded-sm text-muted hover:text-primary hover:underline">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-xl font-semibold text-[#565656]">{footerColumns.contact.heading}</h2>
          <address className="mt-3 space-y-2 text-sm leading-relaxed text-muted not-italic">
            <p>{secretariat.venueAddress}</p>
            <dl className="space-y-2">
              {secretariatChannels.map(({ id, label, text, href }) => (
                <div key={id}>
                  <dt className="font-semibold text-navy">{label}</dt>
                  <dd className="wrap-anywhere">
                    <a href={href} className="rounded-sm text-primary underline underline-offset-4">{text}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </address>
          <ul className="mt-3 space-y-1 text-sm">
            {footerColumns.contact.links.map(({ href, label }) => (
              <li key={href}><a href={href} className="inline-flex min-h-9 items-center rounded-sm font-medium text-primary underline underline-offset-4">{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line bg-white/60">
        <div className="site-container flex flex-wrap justify-between gap-x-6 gap-y-2 py-4 text-sm leading-relaxed text-muted">
          <p>{copyright}</p>
          <p>{disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
