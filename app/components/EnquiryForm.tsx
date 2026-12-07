"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { Button } from "./ui/button";

type Field = "name" | "email" | "phone" | "topic" | "message";
type Errors = Partial<Record<Field, string>>;

const enquiryTopicOptions = [
  "Conference Registration",
  "Pre-Conference Workshops (23 Jan 2027)",
  "Abstract & Paper Submission",
  "Sponsorship & Exhibition",
  "General Enquiry",
] as const;

const control =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 font-sans text-[16px] font-normal leading-[26px] text-[#000000] shadow-none placeholder:text-slate-400 focus:border-[#235B9E] focus:outline-none aria-invalid:border-red-700";

const subscribeToPreview = () => () => {};

// TODO: Wire form submission to backend/email endpoint.
export function EnquiryForm({ topics = enquiryTopicOptions }: { topics?: readonly string[] }) {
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

    if (!String(data.get("name") ?? "").trim()) nextErrors.name = "Enter your full name.";
    if (!(email instanceof HTMLInputElement) || !email.validity.valid) nextErrors.email = "Enter a valid email address.";
    if (!String(data.get("phone") ?? "").trim()) nextErrors.phone = "Enter your phone number.";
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
    return errors[field] && <p id={`enquiry-${field}-error`} className="mt-1.5 font-sans text-sm font-medium text-red-800" role="alert">{errors[field]}</p>;
  }

  return (
    <>
      <div hidden={!confirmed} className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-5 shadow-none">
        <CheckCircle2 className="mb-2 size-6 text-[#195578]" aria-hidden="true" />
        <h4 ref={confirmation} tabIndex={-1} className="font-display text-[24px] font-bold leading-[32px] text-[#2664a8]">
          Enquiry received
        </h4>
        <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
          Your details passed validation. (TODO: Connect to live backend/email endpoint.)
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4 shadow-none"
          onClick={() => {
            setConfirmed(false);
            requestAnimationFrame(() => firstField.current?.focus());
          }}
        >
          Send another enquiry
        </Button>
      </div>

      <form method="post" noValidate onSubmit={submit} hidden={confirmed} className="space-y-4">
        <div>
          <label htmlFor="enquiry-name" className="font-sans text-sm font-semibold text-[#172D65]">Name</label>
          <input
            {...fieldState("name")}
            ref={firstField}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={120}
            className={control}
          />
          {errorMessage("name")}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-email" className="font-sans text-sm font-semibold text-[#172D65]">Email</label>
            <input
              {...fieldState("email")}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              maxLength={254}
              className={control}
            />
            {errorMessage("email")}
          </div>
          <div>
            <label htmlFor="enquiry-phone" className="font-sans text-sm font-semibold text-[#172D65]">Phone</label>
            <input
              {...fieldState("phone")}
              type="tel"
              autoComplete="tel"
              placeholder="+91 ..."
              maxLength={30}
              className={control}
            />
            {errorMessage("phone")}
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-topic" className="font-sans text-sm font-semibold text-[#172D65]">Enquiry Topic</label>
          <select {...fieldState("topic")} defaultValue="" className={control}>
            <option value="" disabled>Select an enquiry topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {errorMessage("topic")}
        </div>

        <div>
          <label htmlFor="enquiry-message" className="font-sans text-sm font-semibold text-[#172D65]">Message</label>
          <textarea
            {...fieldState("message")}
            rows={4}
            minLength={10}
            maxLength={2000}
            placeholder="Your message"
            className={cn(control, "min-h-28 resize-y")}
          />
          {errorMessage("message")}
        </div>

        <button
          type="submit"
          disabled={!previewReady}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#F68B37] px-6 py-3 font-sans text-base font-semibold text-[#FFFFFF] shadow-none transition-colors hover:bg-[#e07a28] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send Enquiry <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </form>
    </>
  );
}
