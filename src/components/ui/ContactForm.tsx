"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const endpoint = "https://api.web3forms.com/submit";
const accessKey = "82c0d72d-0a64-4a3f-87e4-49d93f603ce7";

const fields = [
  { name: "name", label: "Full name", placeholder: "Your name", missing: "Enter your name.", type: "text", autoComplete: "name", maxLength: 120 },
  { name: "email", label: "Email address", placeholder: "you@example.com", missing: "Enter your email address.", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "subject", label: "Subject", placeholder: "What would you like to discuss?", missing: "Enter a subject.", type: "text", maxLength: 180 },
  { name: "message", label: "Message", placeholder: "Tell me more about your project or opportunity.", missing: "Enter a message.", type: "textarea", maxLength: 5000 },
] as const;

type Field = (typeof fields)[number];
type FieldName = Field["name"];
type FieldErrors = Partial<Record<FieldName, string>>;
type FormControl = HTMLInputElement | HTMLTextAreaElement;
type Status = { state: "idle" | "pending" | "success" | "error"; message: string };

function getError(field: Field, control: FormControl) {
  if (!control.value.trim()) return field.missing;
  if (control.validity.typeMismatch) return "Enter an email address in the format name@example.com.";
  return undefined;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const inFlight = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" });
  const submitting = status.state === "pending";

  useEffect(() => {
    // Keep native validation available until the inline validation is interactive.
    if (formRef.current) formRef.current.noValidate = true;
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (inFlight.current || data.has("botcheck")) return;

    const nextErrors: FieldErrors = {};
    let firstInvalid: FormControl | undefined;
    for (const field of fields) {
      const control = form.elements.namedItem(field.name) as FormControl;
      const error = getError(field, control);
      if (error) {
        nextErrors[field.name] = error;
        firstInvalid ??= control;
      }
      data.set(field.name, control.value.trim());
    }

    setErrors(nextErrors);
    if (firstInvalid) {
      setStatus({ state: "error", message: "Review the highlighted fields before sending." });
      requestAnimationFrame(() => firstInvalid.focus());
      return;
    }

    inFlight.current = true;
    setStatus({ state: "pending", message: "Sending your message…" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(15_000),
      });
      const result: { success?: unknown } | null = await response.json();
      if (!response.ok || result?.success !== true) throw new Error("Submission failed");
      form.reset();
      setStatus({ state: "success", message: "Your message was sent. Thanks for reaching out." });
    } catch {
      setStatus({ state: "error", message: "Your message couldn’t be sent. Please try again or reach me by email." });
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <form className="contact-form" ref={formRef} action={endpoint} method="post" onSubmit={submit} aria-labelledby="contact-form-title" data-contact-sequence>
      <h3 id="contact-form-title" className="sr-only">Send a message</h3>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="from_name" value="Portfolio Contact Form" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className="form-grid">
        {fields.map((field) => {
          const id = "contact-" + field.name;
          const error = errors[field.name];
          const controlProps = {
            id,
            name: field.name,
            className: "field",
            placeholder: field.placeholder,
            required: true,
            readOnly: submitting,
            maxLength: field.maxLength,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? id + "-error" : undefined,
            onBlur: (event: React.FocusEvent<FormControl>) => {
              if (submitting || (!event.currentTarget.value && !error)) return;
              const nextError = getError(field, event.currentTarget);
              setErrors((current) => ({ ...current, [field.name]: nextError }));
            },
            onChange: (event: React.ChangeEvent<FormControl>) => {
              if (!error) return;
              const nextError = getError(field, event.currentTarget);
              setErrors((current) => ({ ...current, [field.name]: nextError }));
            },
          };

          return (
            <div className="form-field" key={field.name} data-wide={field.name === "subject" || field.name === "message"} data-contact-reveal>
              <label htmlFor={id}>{field.label} <span aria-hidden="true">*</span></label>
              {field.type === "textarea" ? <textarea {...controlProps} rows={4} /> : (
                <input {...controlProps} type={field.type} autoComplete={"autoComplete" in field ? field.autoComplete : undefined} />
              )}
              {error && <p className="field-error" id={id + "-error"}>{error}</p>}
            </div>
          );
        })}
      </div>
      <button className="button button-primary" type="submit" aria-disabled={submitting || undefined}>
        {submitting ? "Sending…" : "Send message"} <ArrowUpRight aria-hidden="true" size={18} />
      </button>
      <p className="form-status" data-state={status.state} role="status">{status.message}</p>
    </form>
  );
}
