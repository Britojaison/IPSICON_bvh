import { footerInfo, secretariat, secretariatChannels } from "@/app/data/contactFooter";
import { AssetPlaceholder } from "./AssetPlaceholder";

const quickLinks = [
  { label: "About IPSICON", href: "#about" },
  { label: "12 Sub-Themes", href: "#programme" },
  { label: "Pre-Conference Workshops", href: "#programme-schedule" },
  { label: "Abstract Guidelines", href: "#programme-schedule" },
] as const;

const delegateLinks = [
  { label: "Registration Fees", href: "#registration" },
  { label: "Bank & QR Details", href: "#registration" },
  { label: "Accommodation (TODO)", href: "#venue" },
  { label: "Sponsorship (TODO)", href: "#sponsors" },
] as const;

export function SiteFooter() {
  const { title, logo } = footerInfo;

  return (
    <footer className="border-t border-slate-200 bg-[#FFFFFF] text-[#000000]">
      <div className="site-container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.85fr_1.15fr] lg:py-16">
        {/* Col 1: Hospital Logo + Full Address */}
        <div>
          <AssetPlaceholder asset={logo} className="w-full max-w-64 justify-start" />
          <p className="mt-3 font-display text-2xl text-[#1d3e8b]">{title}</p>
          <p className="mt-2 font-sans text-sm leading-relaxed text-[#000000]">
            {secretariat.venueAddress}
          </p>
        </div>

        {/* Col 2: Conference Quick Links */}
        <nav aria-label="Conference quick links">
          <h2 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Conference Quick Links</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm">
            {quickLinks.map(({ href, label }) => (
              <li key={label}>
                <a href={href} className="inline-flex min-h-8 items-center rounded-sm text-[#000000] hover:text-[#2664a8] hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Col 3: Delegate Info */}
        <nav aria-label="Delegate information">
          <h2 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Delegate Info</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm">
            {delegateLinks.map(({ href, label }) => (
              <li key={label}>
                <a href={href} className="inline-flex min-h-8 items-center rounded-sm text-[#000000] hover:text-[#2664a8] hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Col 4: Contact Us */}
        <div className="min-w-0">
          <h2 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Contact Us</h2>
          <dl className="mt-3 space-y-2.5 font-sans text-sm">
            {secretariatChannels.map(({ id, label, text, href }) => {
              const emailParts = id === "email" ? text.split("@") : null;

              return (
                <div key={id} className="min-w-0">
                  <dt className="font-semibold text-[#1d3e8b]">{label}</dt>
                  <dd className="mt-0.5 min-w-0">
                    <a
                      href={href}
                      className="inline-block max-w-full rounded-sm break-words text-[13px] text-[#195578] underline underline-offset-4 hover:text-[#2664a8] sm:text-sm"
                    >
                      {emailParts ? (
                        <>
                          {emailParts[0]}@<wbr />
                          {emailParts[1]}
                        </>
                      ) : (
                        text
                      )}
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 font-sans text-xs leading-relaxed text-[#334155] sm:text-sm">
          <p>Privacy Policy | Cancellation / Refund Policy | Terms &amp; Conditions | IPSICON 2027</p>
          <p>Hosted by {secretariat.organisation}</p>
        </div>
      </div>
    </footer>
  );
}
