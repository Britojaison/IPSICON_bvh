import { profileMembers, profileTabs } from "@/app/data/aboutSpeakers";
import { ConferenceSection } from "./ConferenceSection";
import { SpeakerProfiles } from "./SpeakerProfiles";

export function SpeakersSection() {
  return (
    <ConferenceSection
      id="speakers"
      title="Speakers & Organizing Committee"
      description="Meet the organizing committee and distinguished international and national speakers listed in the conference brochure."
    >
      <SpeakerProfiles profileMembers={profileMembers} profileTabs={profileTabs} />
    </ConferenceSection>
  );
}
