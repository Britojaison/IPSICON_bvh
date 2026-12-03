"use client";

import { useState } from "react";
import { CalendarDays, Clock3 } from "lucide-react";
import type { ProgrammeDay, ProgrammeTrack, SessionItem } from "@/app/data/programme";
import { cn } from "@/app/lib/utils";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

function SessionRow({ session, trackLabel }: { session: SessionItem; trackLabel: string }) {
  const { timeSlot, title, hallOrFormat, speakers, summary } = session;

  return (
    <li className="grid gap-3 bg-white p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4 sm:p-5">
      <p className="flex items-start gap-2 text-sm font-medium leading-snug text-muted">
        <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        {timeSlot}
      </p>
      <div>
        <span className="inline-block rounded-md bg-light-blue px-2 py-1 text-xs leading-snug font-semibold text-primary">
          {trackLabel}
        </span>
        <h4 className="mt-2 font-sans text-xl font-semibold leading-tight text-[#000000]">{title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{hallOrFormat} · {speakers.join(" · ")}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink">{summary}</p>
      </div>
    </li>
  );
}

export function ProgrammeSchedule({
  programmeDays,
  programmeTracks,
}: {
  programmeDays: readonly ProgrammeDay[];
  programmeTracks: Readonly<Record<ProgrammeTrack, string>>;
}) {
  const [track, setTrack] = useState<ProgrammeTrack | "all">("all");
  const dayTabs = [
    ...programmeDays.map(({ id, dayLabel, dateLabel }) => ({ id, label: `${dayLabel} — ${dateLabel}` })),
    { id: "all", label: "All Days" } as const,
  ];
  const trackOptions = [
    { id: "all", label: "All Tracks" },
    { id: "plenary", label: programmeTracks.plenary },
    { id: "symposia", label: programmeTracks.symposia },
    { id: "workshops", label: programmeTracks.workshops },
  ] as const;

  return (
    <Tabs label="Programme days" tabs={dayTabs}>
      {(selectedDay) => {
        const days = programmeDays
          .filter(({ id }) => selectedDay === "all" || selectedDay === id)
          .map((day) => ({
            ...day,
            sessions: day.sessions.filter((session) => track === "all" || session.track === track),
          }));
        const total = days.reduce((count, day) => count + day.sessions.length, 0);

        return (
          <>
            <fieldset className="mb-5">
              <legend className="mb-2 text-sm font-semibold text-navy">Filter by track</legend>
              <div className="flex flex-wrap gap-2">
                {trackOptions.map(({ id, label }) => (
                  <label key={id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="programme-track"
                      value={id}
                      checked={track === id}
                      onChange={() => setTrack(id)}
                      className="peer sr-only"
                    />
                    <span className={cn(
                      "inline-flex min-h-11 items-center rounded-full border border-line px-3 py-1.5 text-sm font-medium text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:border-primary",
                      track === id ? "border-primary bg-light-blue" : "bg-white",
                    )}>
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p role="status" className="sr-only">{total} {total === 1 ? "session" : "sessions"}</p>
            <Entrance key={track} className="grid gap-4">
              {days.map(({ id, dayLabel, dateLabel, sessions, agendaPending }) => (
                <section key={id} aria-labelledby={`programme-${id}-heading`} className="overflow-hidden rounded-xl border border-line bg-surface">
                  <h3 id={`programme-${id}-heading`} className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3 font-sans text-lg font-semibold leading-tight text-[#000000] sm:px-5">
                    <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {dayLabel} — {dateLabel}
                  </h3>
                  {sessions.length ? (
                    <ol className="divide-y divide-line">
                      {sessions.map((session) => <SessionRow key={session.id} session={session} trackLabel={programmeTracks[session.track]} />)}
                    </ol>
                  ) : (
                    <p className="px-4 py-4 text-sm text-muted sm:px-5">
                      {agendaPending ? "The detailed conference timetable is to be announced." : `No sessions are listed for this track on ${dayLabel}.`}
                    </p>
                  )}
                </section>
              ))}
            </Entrance>
          </>
        );
      }}
    </Tabs>
  );
}
