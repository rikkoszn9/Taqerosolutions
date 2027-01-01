"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  budgetOptions,
  fieldNames,
  normalise,
  serviceOptions,
  validate,
  type EnquiryErrors,
  type FieldName,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { buttonStyles } from "./Section";
import { SERVICE_EVENT, type ServiceEventDetail } from "./ServiceLink";

type Status = "idle" | "sending" | "sent" | "not_configured" | "failed" | "offline";

const panel = "glass rounded-[1.75rem] p-5 sm:p-8";

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const notice = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);

  useEffect(() => {
    const onService = (event: Event) => {
      setStatus((s) => (s === "sent" ? "idle" : s));
      // Wait a frame in case the form is replacing the success message.
      requestAnimationFrame(() => {
        const select = form.current?.elements.namedItem("service");
        if (select instanceof HTMLSelectElement) {
          const { option, note, fill } = (event as CustomEvent<ServiceEventDetail>).detail;
          select.value = option;
          const extra = form.current?.elements.namedItem("additional");
          if (note && extra instanceof HTMLTextAreaElement && !extra.value.trim()) extra.value = note;
          // Details from the AI assistant. Anything the visitor typed themselves stays.
          for (const [name, value] of Object.entries(fill ?? {})) {
            const el = form.current?.elements.namedItem(name);
            if (name === "service" || !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) continue;
            if (!el.value.trim() || el.value === el.dataset.filled) {
              el.value = value;
              el.dataset.filled = value;
            }
          }
          setErrors(({ service: _cleared, ...rest }) => rest);
        }
      });
    };
    window.addEventListener(SERVICE_EVENT, onService);
    return () => window.removeEventListener(SERVICE_EVENT, onService);
  }, []);

  useEffect(() => {
    if (status !== "idle" && status !== "sending") notice.current?.focus();
  }, [status]);

  const read = () => normalise(Object.fromEntries(new FormData(form.current!)));

  function showErrors(found: EnquiryErrors) {
    setErrors(found);
    const first = fieldNames.find((name) => found[name]);
    if (first) document.getElementById(first)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setAttempted(true);

    const enquiry = read();
    const found = validate(enquiry);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      showErrors(found);
      return;
    }

    setErrors({});
    setStatus("sending");
    const contact_ref = new FormData(form.current!).get("contact_ref");

    let response: Response;
    try {
      response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, contact_ref }),
      });
    } catch {
      setStatus("offline");
      return;
    }

    const result = (await response.json().catch(() => null)) as {
      code?: string;
      errors?: EnquiryErrors;
    } | null;

    if (response.ok && result?.code === "delivered") {
      setAttempted(false);
      setStatus("sent");
    } else if (result?.code === "invalid" && result.errors) {
      setStatus("idle");
      showErrors(result.errors);
    } else {
      setStatus(result?.code === "not_configured" ? "not_configured" : "failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={notice} tabIndex={-1} role="status" className={`${panel} self-start !outline-none sm:!p-12`}>
        <CircleCheck className="size-10 text-sky" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-5 text-3xl font-semibold tracking-tight">Your enquiry has been sent</h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-mist">
          Thank you for telling us about your business. We’ll read it and reply to the email address
          you gave us.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`${buttonStyles.secondary} mt-8`}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name: FieldName, hint?: boolean) => ({
    id: name,
    name,
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [errors[name] && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form
      ref={form}
      id="enquiry-form"
      noValidate
      onSubmit={onSubmit}
      onChange={() => attempted && setErrors(validate(read()))}
      className={panel}
    >
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field name="name" label="Full name" error={errors.name}>
          <input {...field("name")} type="text" autoComplete="name" required />
        </Field>
        <Field name="business" label="Business name" error={errors.business}>
          <input {...field("business")} type="text" autoComplete="organization" required />
        </Field>
        <Field name="email" label="Email address" error={errors.email}>
          <input {...field("email")} type="email" autoComplete="email" required />
        </Field>
        <Field name="website" label="Website" optional error={errors.website}>
          <input {...field("website")} type="text" inputMode="url" autoComplete="url" autoCapitalize="none" />
        </Field>
        <Field name="service" label="What service are you interested in?" error={errors.service} wide>
          <select {...field("service")} defaultValue="" required>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field
          name="message"
          label="Tell us about your business and what you want to automate."
          error={errors.message}
          wide
        >
          <textarea {...field("message")} rows={5} required />
        </Field>
        <Field name="budget" label="Approximate budget" optional error={errors.budget} wide>
          <select {...field("budget")} defaultValue="">
            <option value="">Choose a range</option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field name="additional" label="Additional information" optional error={errors.additional} wide>
          <textarea {...field("additional")} rows={3} />
        </Field>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact_ref">Leave this empty</label>
        <input id="contact_ref" name="contact_ref" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {(status === "not_configured" || status === "failed" || status === "offline") && (
        <div
          ref={notice}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 rounded-lg border border-alert/60 bg-alert/10 p-4 leading-relaxed !outline-none"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0 text-alert" aria-hidden="true" />
          <div>
            <p className="font-medium">Your enquiry was not sent</p>
            <p className="mt-1 text-[#d3d6de]">
              {status === "not_configured" && "This form isn’t connected to an inbox yet. "}
              {status === "failed" && "Something went wrong on our side. Please try again in a few minutes. "}
              {status === "offline" && "We couldn’t reach the server. Check your connection and try again. "}
              Your answers are still here.
              {site.contactEmail && (
                <>
                  {" "}
                  You can also write to{" "}
                  <a className="underline" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={`${buttonStyles.primary} mt-7 w-full aria-disabled:opacity-70 sm:w-auto sm:px-10`}
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="mt-4 text-[0.9rem] leading-relaxed text-mist">
        We use these details to respond to your enquiry. See our{" "}
        <Link href="/privacy" className="text-white underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  optional,
  hint,
  error,
  wide,
  children,
}: {
  name: FieldName;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-2 block font-medium leading-snug">
        {label}
        {optional && <span className="font-normal text-mist"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="-mt-1 mb-2 text-[0.9rem] text-mist">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-[0.9rem] leading-snug text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
