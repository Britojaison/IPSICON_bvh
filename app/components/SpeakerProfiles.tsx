"use client";

import type { ProfileMember } from "@/app/data/aboutAndSpeakers";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

function MemberAvatar({
  name,
  photoUrl,
  sizeClass,
}: {
  name: string;
  photoUrl?: string;
  sizeClass: string;
}) {
  return (
    /* TODO: Replace fallback /image/photo.jpg with individual client-supplied 1:1 headshots */
    <div className={`shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#DCE3EE] ${sizeClass}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoUrl ?? "/image/photo.jpg"}
        alt={name}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export function SpeakerProfiles({
  profileMembers,
  profileTabs,
}: {
  profileMembers: readonly ProfileMember[];
  profileTabs: readonly { id: ProfileMember["category"]; label: string }[];
}) {
  return (
    <Tabs
      label="Speaker and committee categories"
      tabs={profileTabs}
      variant="editorial"
    >
      {(category) => {
        const members = profileMembers.filter((member) => member.category === category);
        const leadMember = category === "committee" ? members[0] : null;
        const gridMembers = leadMember ? members.slice(1) : members;

        return (
          <Entrance>
            {/* Featured Lead Card (Organizing Committee Chief Patron) */}
            {leadMember && (
              <div className="mb-5 flex w-full flex-row items-center gap-3.5 rounded-2xl border border-[#f58634]/30 border-t-4 border-t-[#f58634] bg-[#FAF4ED] p-4 shadow-none sm:mb-7 sm:gap-5 sm:p-6">
                <MemberAvatar
                  name={leadMember.name}
                  photoUrl={leadMember.photoUrl}
                  sizeClass="h-28 w-28 sm:h-32 sm:w-32"
                />
                <div className="min-w-0 flex-1 text-left">
                  <span className="inline-block rounded-full bg-[#1d3e8b] px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-wider text-[#FFFFFF] uppercase sm:px-3 sm:py-1 sm:text-[11px]">
                    {leadMember.role}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#2664a8] sm:mt-2 sm:text-2xl">
                    {leadMember.name}
                  </h3>
                  <p className="mt-0.5 font-sans text-xs leading-snug text-slate-700 sm:mt-1 sm:text-[15px]">
                    {leadMember.affiliation}
                  </p>
                </div>
              </div>
            )}

            {/* Compact 2-Column Mobile / 4-Column Desktop Member Grid */}
            <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {gridMembers.map(({ id, name, role, groupLabel, affiliation, category: memberCategory, photoUrl }) => {
                const badgeText = memberCategory === "committee" ? role : groupLabel;

                return (
                  <li key={id} className="min-w-0">
                    <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200/90 border-t-2 border-t-[#2664a8] bg-[#EEF2F7] p-3.5 text-center shadow-none sm:p-5 lg:p-6">
                      <MemberAvatar
                        name={name}
                        photoUrl={photoUrl}
                        sizeClass="mb-2.5 h-28 w-28 sm:mb-3.5 sm:h-36 sm:w-36"
                      />
                      <div className="mb-1.5 flex min-h-[2.25rem] w-full items-center justify-center sm:mb-2 sm:min-h-[2.5rem]">
                        <span className="inline-block max-w-full rounded-full border border-slate-200/80 bg-white/80 px-2 py-0.5 font-sans text-[10px] font-semibold leading-tight tracking-[0.06em] text-[#1d3e8b] uppercase break-words sm:px-2.5 sm:text-[11px]">
                          {badgeText}
                        </span>
                      </div>
                      <h3 className="mb-2.5 flex min-h-[2.625rem] items-center justify-center font-display text-[15px] leading-snug font-bold text-[#2664a8] break-words sm:mb-3 sm:min-h-[3.25rem] sm:text-[18px] lg:text-[19px]">
                        <span className="line-clamp-2">{name}</span>
                      </h3>
                      <div className="mt-auto w-full border-t border-slate-300/60 pt-2.5 sm:pt-3">
                        <p className="line-clamp-3 min-h-[3rem] font-sans text-[12px] leading-4 text-slate-700 break-words sm:min-h-[3.75rem] sm:text-[13px] sm:leading-5">
                          {affiliation}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Entrance>
        );
      }}
    </Tabs>
  );
}
