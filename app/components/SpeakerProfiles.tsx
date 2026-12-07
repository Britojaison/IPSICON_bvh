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
      onDarkSurface
    >
      {(category) => {
        const members = profileMembers.filter((member) => member.category === category);
        const leadMember = category === "committee" ? members[0] : null;
        const gridMembers = leadMember ? members.slice(1) : members;

        return (
          <Entrance>
            {/* Featured Lead Card (Organizing Committee Chief Patron) */}
            {leadMember && (
              <div className="flex w-full flex-col items-center gap-6 rounded-2xl border border-white/20 border-t-4 border-t-[#f58634] bg-[#FAF4ED] p-6 shadow-none sm:flex-row sm:items-start md:p-8">
                {/* TODO: Replace with client-supplied 1:1 headshot */}
                <div
                  role="img"
                  aria-label={`${leadMember.name} 1:1 headshot placeholder`}
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-[#DCE3EE]"
                >
                  <User className="size-10 text-[#195578]" aria-hidden="true" />
                </div>
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <span className="inline-block rounded-md bg-[#1d3e8b] px-3 py-1 font-sans text-xs font-semibold text-[#FFFFFF]">
                    {leadMember.role}
                  </span>
                  <h3 className="mt-3 font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                    {leadMember.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
                    {leadMember.affiliation}
                  </p>
                </div>
              </div>
            )}

            {/* 4-Column Member Grid */}
            <ul
              className={
                leadMember
                  ? "mt-6 grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  : "grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              }
            >
              {gridMembers.map(({ id, name, role, affiliation }) => (
                <li key={id} className="min-w-0">
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-start rounded-2xl border border-white/20 bg-[#EEF2F7] p-6 text-center shadow-none">
                    {/* TODO: Replace with client-supplied 1:1 headshot */}
                    <div
                      role="img"
                      aria-label={`${name} 1:1 headshot placeholder`}
                      className="mb-4 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-[#DCE3EE]"
                    >
                      <User className="size-10 text-[#195578]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
                      {name}
                    </h3>
                    <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
                      {role ? `${role} · ${affiliation}` : affiliation}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Entrance>
        );
      }}
    </Tabs>
  );
}
