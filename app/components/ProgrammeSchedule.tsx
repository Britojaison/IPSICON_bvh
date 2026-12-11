"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown, Clock3 } from "lucide-react";
import type { ProgrammeDay, ProgrammeTrack, SessionItem } from "@/app/data/programme";
import { cn } from "@/app/lib/utils";
import { Entrance } from "./Entrance";
import { Tabs } from "./ui/tabs";

function SessionRow({ session, trackLabel }: { session: SessionItem; trackLabel: string }) {
  const { timeSlot, title, hallOrFormat, speakers, summary, subTracks } = session;

  return (
    <li className="grid gap-3 bg-white p-4 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4 sm:p-5">
      <p className="flex items-start gap-2 text-sm font-medium leading-snug text-muted">
        <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{timeSlot}</span>
      </p>
      <div className="min-w-0">
        <span className="inline-block rounded-md bg-light-blue px-2 py-1 text-xs leading-snug font-semibold text-primary">
          {trackLabel}
        </span>
        <h4 className="mt-2 font-sans text-lg font-semibold leading-snug text-[#000000] sm:text-xl">{title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{hallOrFormat} · {speakers.join(" · ")}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink">{summary}</p>
        {subTracks && subTracks.length > 0 && (
          <details className="group mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 font-sans text-xs font-semibold text-[#1d3e8b]">
              <span>View Track &amp; Session Details ({subTracks.length})</span>
              <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80 px-3.5 py-2">
              {subTracks.map((sub) => (
                <li key={`${sub.label}-${sub.title}`} className="py-2.5 text-xs leading-5 text-slate-700">
                  <p className="font-semibold text-[#172D65]">
                    <span className="mr-1.5 inline-block rounded bg-white px-1.5 py-0.5 text-[11px] font-bold text-[#2664a8] border border-slate-200">
                      {sub.label}
                    </span>
                    {sub.title}
                  </p>
                  {sub.chairOrMeta && (
                    <p className="mt-1 font-medium text-[#195578]">{sub.chairOrMeta}</p>
                  )}
                  <ul className="mt-1 space-y-0.5">
                    {sub.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </details>
        )}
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
    { id: "all", label: "All Days" } as const,
    ...programmeDays.map(({ id, dayLabel, dateLabel }) => ({ id, label: `${dayLabel} · ${dateLabel}` })),
  ];
  const trackOptions = [
    { id: "all", label: "All Tracks" },
    { id: "plenary", label: programmeTracks.plenary },
    { id: "symposia", label: programmeTracks.symposia },
    { id: "workshops", label: programmeTracks.workshops },
    { id: "general", label: programmeTracks.general },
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
                    {dayLabel} · {dateLabel}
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
