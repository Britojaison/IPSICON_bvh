"use client";

import type { ProfileMember } from "@/app/data/aboutSpeakers";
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
    <Tabs label="Speaker and committee categories" tabs={profileTabs}>
      {(category) => (
        <Entrance>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileMembers
              .filter((member) => member.category === category)
              .map(({ id, name, role, affiliation, placeholderLabel, dimensions: { width, height } }) => (
                <li key={id} className="min-w-0">
                  <Card className="h-full overflow-hidden">
                    <div className="border-b border-line bg-surface p-5">
                      <AssetPlaceholder
                        asset={{ label: placeholderLabel, dimensions: `${width} × ${height}` }}
                        style={{ aspectRatio: `${width} / ${height}` }}
                        className="mx-auto w-full max-w-[13rem]"
                        showDimensions
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="font-sans text-2xl font-semibold leading-tight text-[#565656]">{name}</h3>
                      <p className="mt-2 text-sm font-semibold text-primary">{role}</p>
                      <p className="mt-1 text-sm text-muted">{affiliation}</p>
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
