import { profileMembers, profileTabs } from "@/app/data/aboutAndSpeakers";
import { ConferenceSection } from "./ConferenceSection";
import { SpeakerProfiles } from "./SpeakerProfiles";

export function SpeakersSection() {
  return (
    <ConferenceSection
      id="speakers"
      title="Speakers & Organizing Committee"
      className="scroll-mt-24 bg-[#FFFFFF]"
    >
      <SpeakerProfiles profileMembers={profileMembers} profileTabs={profileTabs} />
    </ConferenceSection>
  );
}
