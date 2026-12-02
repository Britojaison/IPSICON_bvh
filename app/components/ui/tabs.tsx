"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type Tab<Id extends string> = { id: Id; label: string };

export function Tabs<Id extends string>({
  label,
  tabs,
  children,
}: {
  label: string;
  tabs: readonly Tab<Id>[];
  children: (id: Id) => ReactNode;
}) {
  const prefix = useId();
  const [selected, setSelected] = useState(tabs[0]?.id);

  return (
    <>
      <div role="tablist" aria-label={label} className="mb-6 flex flex-wrap gap-2 border-b border-line pb-3">
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            id={`${prefix}-${id}-tab`}
            type="button"
            role="tab"
            aria-controls={`${prefix}-${id}-panel`}
            aria-selected={selected === id}
            tabIndex={selected === id ? 0 : -1}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => {
              const destinations = {
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              };
              if (!Object.hasOwn(destinations, event.key)) return;
              const destination = destinations[event.key as keyof typeof destinations];

              event.preventDefault();
              const nextTab = tabs[destination].id;
              setSelected(nextTab);
              document.getElementById(`${prefix}-${nextTab}-tab`)?.focus();
            }}
            className={cn(
              "min-h-11 rounded-lg border px-4 py-2 text-left text-sm font-semibold motion-safe:transition-colors",
              selected === id
                ? "border-primary bg-primary text-white"
                : "border-line bg-white text-primary hover:border-primary hover:bg-light-blue",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id }) => (
        <div
          key={id}
          id={`${prefix}-${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${prefix}-${id}-tab`}
          hidden={selected !== id}
          tabIndex={0}
        >
          {selected === id && children(id)}
        </div>
      ))}
    </>
  );
}
