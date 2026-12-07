import type { CSSProperties } from "react";
import Image from "next/image";
import type { AssetPlaceholder as PlaceholderData } from "@/app/data/conference";
import { cn } from "@/app/lib/utils";

export function AssetPlaceholder({
  asset,
  className,
  imageClassName,
  showDimensions = false,
  priority = false,
  style,
}: {
  asset: PlaceholderData;
  className?: string;
  imageClassName?: string;
  showDimensions?: boolean;
  priority?: boolean;
  style?: CSSProperties;
}) {
  if (asset.src) {
    return (
      <div
        style={style}
        className={cn("flex min-w-0 items-center justify-center", className)}
      >
        <Image
          src={asset.src}
          alt={asset.alt ?? asset.label}
          width={asset.width ?? 240}
          height={asset.height ?? 80}
          priority={priority}
          className={cn("h-auto max-h-full w-auto max-w-full object-contain", imageClassName)}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${asset.label} (${asset.dimensions} pixels)`}
      style={style}
      className={cn("flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-placeholder-line bg-placeholder px-3 py-3 text-center text-xs leading-snug font-medium text-primary", className)}
    >
      <span>{asset.label}</span>
      {showDimensions && <span className="text-[0.9em] font-normal text-muted">{asset.dimensions} px</span>}
    </div>
  );
}
