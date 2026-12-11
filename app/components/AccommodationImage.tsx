"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, ChevronLeft, ChevronRight } from "lucide-react";

export interface AccommodationSlide {
  src: string;
  alt: string;
  badge: "Hotel" | "Room";
}

export function AccommodationSlider({ slides }: { slides: readonly AccommodationSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [erroredIndices, setErroredIndices] = useState<Record<number, boolean>>({});

  const current = slides[activeIndex] ?? slides[0];
  const hasError = Boolean(erroredIndices[activeIndex]);

  function prevSlide() {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function nextSlide() {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100">
      {!hasError ? (
        <Image
          src={current.src}
          alt={current.alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 360px"
          className="h-full w-full object-cover"
          onError={() => setErroredIndices((prev) => ({ ...prev, [activeIndex]: true }))}
        />
      ) : (
        /* TODO: Replace with verified accommodation image if missing */
        <div
          role="img"
          aria-label={current.alt}
          className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#DCE3EE] px-2 text-center"
        >
          <Building2 className="h-5 w-5 text-[#1d3e8b]" aria-hidden="true" />
          <span className="font-sans text-[11px] font-medium text-[#1d3e8b]">
            {current.badge} TBC
          </span>
        </div>
      )}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous image"
            className="absolute top-1/2 left-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-[#1d3e8b] shadow-none transition-colors hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next image"
            className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-[#1d3e8b] shadow-none transition-colors hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="absolute right-2.5 bottom-2 flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.badge} image`}
                aria-pressed={activeIndex === index}
                className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
                  activeIndex === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
