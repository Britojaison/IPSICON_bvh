import { AboutSection } from "./components/AboutSection";
import { ClientConfirmationTracker } from "./components/ClientConfirmationTracker";
import { ContactSection } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { ProgrammeSection } from "./components/ProgrammeSection";
import { RegistrationSection } from "./components/RegistrationSection";
import { SiteFooter } from "./components/SiteFooter";
import { SpeakersSection } from "./components/SpeakersSection";
import { SponsorsSection } from "./components/SponsorsSection";
import { VenueSection } from "./components/VenueSection";

export default function Home() {
  const showClientReview = process.env.NODE_ENV === "development" && process.env.IPSICON_CLIENT_REVIEW === "true";

  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <SpeakersSection />
        <ProgrammeSection />
        <RegistrationSection />
        <SponsorsSection />
        <VenueSection />
        <ContactSection />
        {showClientReview && <ClientConfirmationTracker />}
      </main>
      <SiteFooter />
    </>
  );
}
