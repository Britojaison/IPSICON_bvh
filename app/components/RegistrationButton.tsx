import { ArrowRight, ArrowUpRight } from "lucide-react";
import { conference } from "@/app/data/conference";
import { Button } from "./ui/button";

export function RegistrationButton({
  className,
  pendingId,
  fallbackHref,
}: {
  className?: string;
  pendingId: string;
  fallbackHref?: "#registration";
}) {
  const { label, url } = conference.registration;

  if (url) {
    return (
      <Button asChild size="lg" className={className}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {label} <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    );
  }

  if (fallbackHref) {
    return (
      <Button asChild size="lg" className={className}>
        <a href={fallbackHref} aria-describedby={pendingId}>
          {label} <ArrowRight aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <Button type="button" disabled size="lg" className={className} aria-describedby={pendingId}>
      {label} <ArrowUpRight aria-hidden="true" />
    </Button>
  );
}
