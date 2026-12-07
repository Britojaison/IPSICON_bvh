"use client";

import { User } from "lucide-react";
import type { ProfileMember } from "@/app/data/aboutAndSpeakers";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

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
              <div className="mb-8 flex w-full flex-col items-center gap-5 rounded-2xl border border-[#f58634]/30 border-t-4 border-t-[#f58634] bg-[#FAF4ED] p-6 shadow-none sm:flex-row sm:items-center md:p-7">
                {/* TODO: Replace with client-supplied 1:1 headshot */}
                <div
                  role="img"
                  aria-label={`${leadMember.name} 1:1 headshot placeholder`}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#DCE3EE] ring-2 ring-white"
                >
                  <User className="size-9 text-[#1d3e8b]" aria-hidden="true" />
                </div>
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <span className="inline-block rounded-full bg-[#1d3e8b] px-3 py-1 font-sans text-[11px] font-semibold tracking-wider text-[#FFFFFF] uppercase">
                    {leadMember.role}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#2664a8]">
                    {leadMember.name}
                  </h3>
                  <p className="mt-1 font-sans text-[15px] text-slate-700">
                    {leadMember.affiliation}
                  </p>
                </div>
              </div>
            )}

            {/* 4-Column Member Grid */}
            <ul className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {gridMembers.map(({ id, name, role, groupLabel, affiliation, category: memberCategory }) => {
                const badgeText = memberCategory === "committee" ? role : groupLabel;
                const designation =
                  memberCategory === "committee"
                    ? affiliation
                    : role
                      ? `${role} · ${affiliation}`
                      : affiliation;

                return (
                  <li key={id} className="min-w-0">
                    <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200/90 border-t-2 border-t-[#2664a8] bg-[#EEF2F7] p-6 text-center shadow-none">
                      {/* TODO: Replace with client-supplied 1:1 headshot */}
                      <div
                        role="img"
                        aria-label={`${name} 1:1 headshot placeholder`}
                        className="mb-3.5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#DCE3EE] ring-2 ring-white"
                      >
                        <User className="size-7 text-[#1d3e8b]" aria-hidden="true" />
                      </div>
                      <span className="mb-2.5 inline-block rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-[0.08em] text-[#1d3e8b] uppercase">
                        {badgeText}
                      </span>
                      <h3 className="mb-4 font-display text-[19px] leading-snug font-bold text-[#2664a8]">
                        {name}
                      </h3>
                      <div className="mt-auto w-full border-t border-slate-300/60 pt-3.5">
                        <p className="font-sans text-[13.5px] leading-5 text-slate-700">
                          {designation}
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
