"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { Button } from "./ui/button";

type Field = "name" | "email" | "topic" | "message";
type Errors = Partial<Record<Field, string>>;

const control = "mt-1.5 h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-base text-ink placeholder:text-muted aria-invalid:border-red-700";
const subscribeToPreview = () => () => {};

export function EnquiryForm({ topics }: { topics: readonly string[] }) {
  const previewReady = useSyncExternalStore(subscribeToPreview, () => true, () => false);
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (confirmed) confirmation.current?.focus();
  }, [confirmed]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};
    const email = form.elements.namedItem("email");

    if (!String(data.get("name") ?? "").trim()) nextErrors.name = "Enter your name.";
    if (!(email instanceof HTMLInputElement) || !email.validity.valid) nextErrors.email = "Enter a valid email address.";
    if (!topics.includes(String(data.get("topic")))) nextErrors.topic = "Choose an enquiry topic.";
    if (String(data.get("message") ?? "").trim().length < 10) nextErrors.message = "Enter at least 10 characters.";

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = form.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    form.reset();
    setConfirmed(true);
  }

  function fieldState(field: Field) {
    return {
      id: `enquiry-${field}`,
      name: field,
      required: true,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
      onChange: () => {
        if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
      },
    };
  }

  function errorMessage(field: Field) {
    return errors[field] && <p id={`enquiry-${field}-error`} className="mt-1.5 text-sm font-medium text-red-800" role="alert">{errors[field]}</p>;
  }

  return (
    <>
      <div hidden={!confirmed} className="rounded-xl border border-accent-border bg-light-blue p-5">
        <CheckCircle2 className="mb-2 size-6 text-primary" aria-hidden="true" />
        <h3 ref={confirmation} tabIndex={-1} className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">Enquiry preview complete</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">Your details passed validation. This was a local preview.</p>
        <Button type="button" variant="outline" className="mt-4" onClick={() => {
          setConfirmed(false);
          requestAnimationFrame(() => firstField.current?.focus());
        }}>Write another enquiry</Button>
      </div>
      <form method="post" noValidate onSubmit={submit} hidden={confirmed} className="space-y-4">
        <p className="text-sm leading-relaxed text-muted">This form previews your enquiry locally. All fields are required.</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="text-sm font-semibold text-navy">Full name</label>
            <input {...fieldState("name")} ref={firstField} type="text" autoComplete="name" maxLength={120} className={control} />
            {errorMessage("name")}
          </div>
          <div>
            <label htmlFor="enquiry-email" className="text-sm font-semibold text-navy">Email address</label>
            <input {...fieldState("email")} type="email" autoComplete="email" maxLength={254} className={control} />
            {errorMessage("email")}
          </div>
        </div>
        <div>
          <label htmlFor="enquiry-topic" className="text-sm font-semibold text-navy">Enquiry topic</label>
          <select {...fieldState("topic")} defaultValue="" className={control}>
            <option value="" disabled>Select a topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {errorMessage("topic")}
        </div>
        <div>
          <label htmlFor="enquiry-message" className="text-sm font-semibold text-navy">Message</label>
          <textarea {...fieldState("message")} rows={4} minLength={10} maxLength={2000} className={cn(control, "min-h-28 resize-y")} />
          {errorMessage("message")}
        </div>
        <Button type="submit" disabled={!previewReady} className="bg-[#F68B37] text-white hover:bg-[#F68B37]/90">Preview enquiry <ArrowRight aria-hidden="true" /></Button>
      </form>
    </>
  );
}
