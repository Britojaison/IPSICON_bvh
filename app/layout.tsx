import type { Metadata } from "next";
import { Libre_Baskerville, Roboto } from "next/font/google";
import { Navbar } from "./components/Navbar";
import { conference } from "./data/conference";
import { conferenceBrochure } from "./data/conferenceBrochure";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const title = conferenceBrochure.title;
const description = `${conference.title} explores psychosocial and spiritual interventions in healthcare on ${conference.dates.label} at ${conference.venue.name}, ${conference.venue.location}.`;
const siteUrl = conference.siteUrl ?? undefined;

export const metadata: Metadata = {
  title,
  description,
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  openGraph: {
    title,
    description,
    siteName: conference.title,
    type: "website",
    locale: "en_IN",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${roboto.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <Navbar
          title={conference.title}
          hospitalLogo={conference.assets.hospitalLogo}
          navigation={conference.navigation}
          registration={{ label: conference.registration.label, url: conference.registration.url }}
        />
        {children}
      </body>
    </html>
  );
}
