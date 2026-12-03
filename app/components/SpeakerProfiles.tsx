"use client";

import type { ProfileMember } from "@/app/data/aboutAndSpeakers";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { Entrance } from "./Entrance";
import { Card } from "./ui/card";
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
      {(category) => (
        <Entrance>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileMembers
              .filter((member) => member.category === category)
              .map(({ id, name, affiliation, placeholderLabel, dimensions: { width, height } }) => (
                <li key={id} className="min-w-0">
                  <Card className="flex h-full flex-col overflow-hidden border-[#E2E8F0]">
                    {/* TODO: Replace portrait placeholder with client-supplied portrait */}
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-5">
                      <AssetPlaceholder
                        asset={{
                          label: placeholderLabel,
                          dimensions: `${width} × ${height}`,
                          src: "/image/photo.jpg",
                          alt: `${name} temporary portrait`,
                          width: 720,
                          height: 360,
                        }}
                        className="mx-auto w-full max-w-[12.5rem] overflow-hidden rounded-lg"
                        imageClassName="aspect-square w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">{name}</h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#000000]">{affiliation}</p>
                    </div>
                  </Card>
                </li>
              ))}
          </ul>
        </Entrance>
      )}
    </Tabs>
  );
}
