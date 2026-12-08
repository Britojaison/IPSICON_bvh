"use client";

import Image from "next/image";
import { User } from "lucide-react";
import type { ProfileMember } from "@/app/data/aboutAndSpeakers";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

function MemberAvatar({
  name,
  photoUrl,
  sizeClass,
  iconClass,
}: {
  name: string;
  photoUrl?: string;
  sizeClass: string;
  iconClass: string;
}) {
  if (photoUrl) {
    return (
      <div className={`relative shrink-0 overflow-hidden rounded-full bg-[#DCE3EE] ring-2 ring-white ${sizeClass}`}>
        <Image src={photoUrl} alt={name} fill sizes="80px" className="object-cover object-top" />
      </div>
    );
  }

  return (
    /* TODO: Replace with client-supplied 1:1 headshot */
    <div
      role="img"
      aria-label={`${name} 1:1 headshot placeholder`}
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DCE3EE] ring-2 ring-white ${sizeClass}`}
    >
      <User className={iconClass} aria-hidden="true" />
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
                  sizeClass="h-16 w-16 sm:h-20 sm:w-20"
                  iconClass="size-7 sm:size-9 text-[#1d3e8b]"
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
                        sizeClass="mb-2.5 h-14 w-14 sm:mb-3.5 sm:h-16 sm:w-16"
                        iconClass="size-6 sm:size-7 text-[#1d3e8b]"
                      />
                      <span className="mb-1.5 inline-block max-w-full rounded-full border border-slate-200/80 bg-white/80 px-2 py-0.5 font-sans text-[10px] font-semibold leading-tight tracking-[0.06em] text-[#1d3e8b] uppercase break-words sm:mb-2 sm:px-2.5 sm:text-[11px]">
                        {badgeText}
                      </span>
                      <h3 className="mb-2.5 font-display text-[15px] leading-snug font-bold text-[#2664a8] break-words sm:mb-3 sm:text-[18px] lg:text-[19px]">
                        {name}
                      </h3>
                      <div className="mt-auto w-full border-t border-slate-300/60 pt-2.5 sm:pt-3">
                        <p className="font-sans text-[12px] leading-4 text-slate-700 break-words sm:text-[13px] sm:leading-5">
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
