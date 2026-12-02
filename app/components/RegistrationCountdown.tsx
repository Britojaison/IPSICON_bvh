"use client";

import { useEffect, useState } from "react";

export function RegistrationCountdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const targetTime = Date.parse(target);
    if (!Number.isFinite(targetTime)) return;

    function tick() {
      const seconds = Math.max(0, Math.ceil((targetTime - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) clearInterval(timer);
    }

    const timer = setInterval(tick, 1000);
    tick();
    return () => clearInterval(timer);
  }, [target]);

  if (remaining === null || remaining === 0) return null;

  const units = [
    { label: "Days", value: Math.floor(remaining / 86400) },
    { label: "Hours", value: Math.floor((remaining % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((remaining % 3600) / 60) },
    { label: "Seconds", value: remaining % 60 },
  ];

  return (
    <div role="timer" aria-label="Conference countdown" className="mt-5 border-t border-line pt-4">
      <p className="mb-2 text-sm font-semibold text-navy">Conference starts in</p>
      <dl className="grid grid-cols-4 gap-2 text-center">
        {units.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse rounded-lg bg-light-blue px-1 py-2">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-lg font-semibold text-primary tabular-nums">{String(value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
