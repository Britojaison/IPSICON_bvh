"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyValueButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-1 font-sans text-[11px] font-semibold text-[#1d3e8b] transition-colors hover:bg-[#EAF5FA]"
    >
      {copied ? <Check className="size-3 text-emerald-700" aria-hidden="true" /> : <Copy className="size-3" aria-hidden="true" />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
