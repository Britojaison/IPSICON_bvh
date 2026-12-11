"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import type { ProfileMember } from "@/app/data/aboutAndSpeakers";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

function MemberAvatar({
  name,
  photoUrl,
  frameClass,
  sizes = "(max-width: 640px) 50vw, 25vw",
}: {
  name: string;
  photoUrl?: string;
  frameClass: string;
  sizes?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (photoUrl && !hasError) {
    return (
      <div className={`relative shrink-0 overflow-hidden bg-slate-100 ${frameClass}`}>
        <Image
          src={photoUrl}
          alt={name}
          fill
          unoptimized
          sizes={sizes}
          className="h-full w-full object-cover object-top"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    /* TODO: Replace with client-supplied 720 × 360 (2:1) portrait */
    <div
      role="img"
      aria-label={`${name} portrait placeholder`}
      className={`flex shrink-0 flex-col items-center justify-center gap-1 overflow-hidden bg-[#DCE3EE] px-2 text-center ${frameClass}`}
    >
      <User className="size-7 text-[#1d3e8b]" aria-hidden="true" />
      <span className="font-sans text-[10px] leading-tight font-medium text-[#1d3e8b]">
        Portrait TBC
      </span>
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
              <div className="mb-5 flex w-full flex-col items-center gap-4 rounded-2xl border border-[#f58634]/30 border-t-4 border-t-[#f58634] bg-[#FAF4ED] p-4 shadow-none sm:mb-7 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                <MemberAvatar
                  name={leadMember.name}
                  photoUrl={leadMember.photoUrl}
                  frameClass="h-52 w-full rounded-xl border border-slate-200/80 sm:w-64"
                  sizes="(max-width: 640px) 100vw, 256px"
                />
                <div className="min-w-0 flex-1 text-center sm:text-left">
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
                    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 border-t-2 border-t-[#2664a8] bg-[#EEF2F7] shadow-none">
                      <MemberAvatar
                        name={name}
                        photoUrl={photoUrl}
                        frameClass="h-52 w-full border-b border-slate-200/80 sm:h-56"
                      />
                      <div className="flex flex-1 flex-col items-center p-3.5 text-center sm:p-5">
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
