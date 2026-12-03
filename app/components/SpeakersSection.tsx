import { profileMembers, profileTabs } from "@/app/data/aboutAndSpeakers";
import { ConferenceSection } from "./ConferenceSection";
import { SpeakerProfiles } from "./SpeakerProfiles";

export function SpeakersSection() {
  return (
    <ConferenceSection
      id="speakers"
      title="Speakers & Organizing Committee"
      className="scroll-mt-24 bg-[#235B9E] text-white"
      headingClassName="text-white"
    >
      <SpeakerProfiles profileMembers={profileMembers} profileTabs={profileTabs} />
    </ConferenceSection>
  );
}
