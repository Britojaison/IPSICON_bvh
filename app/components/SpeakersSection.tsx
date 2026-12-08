import { profileMembers, profileTabs } from "@/app/data/aboutAndSpeakers";
import { ConferenceSection } from "./ConferenceSection";
import { SpeakerProfiles } from "./SpeakerProfiles";

export function SpeakersSection() {
  return (
    <ConferenceSection
      id="speakers"
      title="Speakers & Organizing Committee"
      className="scroll-mt-24 bg-[#FFFFFF]"
      headingClassName="text-[28px] leading-[34px] sm:text-[36px] sm:leading-[40px]"
    >
      <SpeakerProfiles profileMembers={profileMembers} profileTabs={profileTabs} />
    </ConferenceSection>
  );
}
