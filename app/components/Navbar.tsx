"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { AssetPlaceholder as PlaceholderData, SectionId } from "@/app/data/conference";
import { cn } from "@/app/lib/utils";
import { AssetPlaceholder } from "./AssetPlaceholder";
import { Button } from "./ui/button";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function Navbar({
  registration,
  navigation,
  hospitalLogo,
  title,
}: {
  registration: { label: string; url: string | null };
  navigation: readonly { id: SectionId; label: string }[];
  hospitalLogo: PlaceholderData;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const activeHash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash || "#home",
    () => "#home",
  );

  function links(mobile = false) {
    return navigation.map(({ id, label }) => {
      const href = `#${id}`;
      const active = activeHash === href;

      return (
        <li key={id}>
          <a
            href={href}
            aria-current={active ? "location" : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              "flex min-h-11 items-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-light-blue hover:text-primary motion-reduce:transition-none",
              mobile && "px-3",
              active && "bg-light-blue font-semibold text-primary",
            )}
          >
            {label}
          </a>
        </li>
      );
    });
  }

  function registerButton(className?: string) {
    return (
      <Button asChild className={className}>
        <a
          href={registration.url ?? "#registration"}
          target={registration.url ? "_blank" : undefined}
          rel={registration.url ? "noopener noreferrer" : undefined}
          onClick={() => setOpen(false)}
        >
          {registration.label}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-white"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a className="skip-link" href="#home">Skip to content</a>
      <div className="site-container flex min-h-[4.75rem] items-center justify-between gap-4">
        <a href="#home" aria-label={`${title} home`} className="flex shrink-0 items-center gap-3 rounded-lg" onClick={() => setOpen(false)}>
          <AssetPlaceholder asset={hospitalLogo} className="shrink-0" imageClassName="h-8 w-auto sm:h-9" priority />
          <span className="font-display text-[1.4rem] leading-none whitespace-nowrap text-navy sm:text-2xl">{title}</span>
        </a>
        <nav aria-label="Main navigation" className="hidden min-[1120px]:block">
          <ul className="flex items-center gap-0.5">{links()}</ul>
        </nav>
        {registerButton("hidden min-[1120px]:inline-flex")}
        <Button
          ref={toggle}
          variant="outline"
          size="icon"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="min-[1120px]:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-b border-line bg-white shadow-card min-[1120px]:hidden"
      >
        <div className="site-container py-4">
          <ul className="grid gap-1 sm:grid-cols-2">{links(true)}</ul>
          {registerButton("mt-4 w-full sm:w-auto")}
        </div>
      </nav>
    </header>
  );
}
