import type { ComponentProps } from "react";
import { cn } from "@/app/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="card" className={cn("rounded-2xl border border-slate-200 bg-white text-ink shadow-none", className)} {...props} />
  );
}
