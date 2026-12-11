"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";

export function AccommodationImage({
  src,
  alt,
  badge,
}: {
  src: string;
  alt: string;
  badge: "Hotel" | "Room";
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100">
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 360px"
          className="h-full w-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        /* TODO: Replace with verified accommodation image if missing */
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#DCE3EE] px-2 text-center"
        >
          <Building2 className="h-5 w-5 text-[#1d3e8b]" aria-hidden="true" />
          <span className="font-sans text-[11px] font-medium text-[#1d3e8b]">
            {badge} TBC
          </span>
        </div>
      )}
      <span className="absolute top-2.5 left-2.5 rounded-md border border-slate-200/80 bg-white/90 px-2 py-0.5 font-sans text-[10px] font-semibold tracking-wider text-[#1d3e8b] uppercase shadow-none">
        {badge}
      </span>
    </div>
  );
}
