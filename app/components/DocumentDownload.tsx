import { Download } from "lucide-react";
import type { DownloadDocument } from "@/app/data/conference";
import { Button } from "./ui/button";

export function DocumentDownload({
  document,
  statusId,
  className,
}: {
  document: DownloadDocument;
  statusId: string;
  className?: string;
}) {
  if (document.path) {
    return (
      <Button asChild size="lg" variant="outline" className={className}>
        <a href={document.path} download>
          {document.label} <Download aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <Button type="button" disabled size="lg" variant="outline" className={className} aria-describedby={statusId}>
        {document.label} <Download aria-hidden="true" />
      </Button>
      <p id={statusId} className="text-xs leading-relaxed text-muted">{document.pending}</p>
    </div>
  );
}
