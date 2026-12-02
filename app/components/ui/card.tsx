import type { ComponentProps } from "react";
import { cn } from "@/app/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="card" className={cn("rounded-2xl border border-line bg-white text-ink shadow-card", className)} {...props} />
  );
}
