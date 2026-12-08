"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type Tab<Id extends string> = { id: Id; label: string };

export function Tabs<Id extends string>({
  label,
  tabs,
  tablistClassName,
  onDarkSurface = false,
  variant = "default",
  children,
}: {
  label: string;
  tabs: readonly Tab<Id>[];
  tablistClassName?: string;
  onDarkSurface?: boolean;
  variant?: "default" | "editorial";
  children: (id: Id) => ReactNode;
}) {
  const prefix = useId();
  const [selected, setSelected] = useState(tabs[0]?.id);

  return (
    <>
      <div
        className={cn(
          variant === "editorial" &&
            (onDarkSurface
              ? "mb-6 border-b border-white/20 pb-4 sm:mb-8 sm:pb-6"
              : "mb-6 border-b border-slate-200 pb-4 sm:mb-8 sm:pb-6"),
        )}
      >
        <div
          role="tablist"
          aria-label={label}
          className={cn(
            variant === "editorial"
              ? "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-12"
              : "mb-6 flex flex-wrap gap-2 border-b border-line pb-3",
            tablistClassName,
          )}
        >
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
              style={
                variant === "editorial"
                  ? {
                      fontFamily:
                        'var(--font-libre-baskerville), "Libre Baskerville", "Libre Baskerville Fallback", Georgia, serif',
                      fontWeight: 600,
                      color: selected === id ? "#f58634" : onDarkSurface ? "rgba(245, 134, 52, 0.55)" : "rgba(245, 134, 52, 0.65)",
                    }
                  : undefined
              }
              className={cn(
                variant === "editorial"
                  ? "cursor-pointer whitespace-nowrap bg-transparent px-0 py-1.5 text-center text-[15px] leading-6 transition-colors duration-200 hover:!text-[#f58634] sm:py-2 sm:text-[20px] sm:leading-[28px]"
                  : cn(
                      "min-h-11 rounded-lg border px-4 py-2 text-left text-sm font-semibold motion-safe:transition-colors",
                      onDarkSurface
                        ? selected === id
                          ? "border-white bg-white text-[#235B9E]"
                          : "border-white/30 bg-white/10 text-white hover:bg-white/20"
                        : selected === id
                          ? "border-primary bg-primary text-white"
                          : "border-line bg-white text-primary hover:border-primary hover:bg-light-blue",
                    ),
              )}
            >
              <span>{label}</span>
              {variant === "editorial" && selected === id && (
                <span
                  aria-hidden="true"
                  className="block"
                  style={{
                    height: "2.5px",
                    backgroundColor: "#f58634",
                    marginTop: "6px",
                    width: "100%",
                    borderRadius: "9999px",
                  }}
                />
              )}
            </button>
          ))}
        </div>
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
