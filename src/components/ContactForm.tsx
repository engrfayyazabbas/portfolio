"use client";

import { useState } from "react";
import { SITE } from "@/data/site";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LABEL = "block text-sm font-medium text-foreground";
const INPUT =
  "mt-2 block min-h-11 w-full rounded-[4px] border border-border bg-surface px-3 py-2.5 text-sm text-foreground transition-colors duration-150 hover:border-border-strong focus:border-accent";
const ERROR = "mt-1.5 text-xs text-error";
const SUBMIT =
  "inline-flex min-h-11 items-center justify-center rounded-[4px] border border-accent bg-accent px-5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-subtle disabled:text-muted";

export function ContactForm() {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const gotcha = String(data.get("_gotcha") ?? "");

    // Silent success for bots that fill the honeypot.
    if (gotcha) return;

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!message) nextErrors.message = "Please write a short message.";
    else if (message.length < 10) {
      nextErrors.message = "Add a little more detail — at least 10 characters.";
    }

    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = nextErrors.name ? "name" : nextErrors.email ? "email" : "message";
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!endpoint) {
      setSubmitError(`The form isn't connected yet. Please email ${SITE.email} directly.`);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message, _gotcha: gotcha }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed: ${response.status}`);
      }

      form.reset();
      setStatus("success");
    } catch {
      setSubmitError("Something went wrong. Please try again or email me directly.");
      setStatus("idle");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onChange={() => {
        if (status === "success") setStatus("idle");
        if (submitError) setSubmitError(null);
      }}
      className="rounded-[6px] border border-border bg-surface p-6 sm:p-8"
    >
      {!endpoint ? (
        <p className="mb-6 rounded-[4px] border border-border bg-surface-subtle p-3 text-sm text-muted">
          The form endpoint isn&apos;t configured yet. Use the email link on this page for now.
        </p>
      ) : null}

      <div>
        <label htmlFor="contact-name" className={LABEL}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={INPUT}
          placeholder="Your name"
        />
        {errors.name ? (
          <p id="contact-name-error" className={ERROR}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="contact-email" className={LABEL}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={INPUT}
          placeholder="you@example.com"
        />
        {errors.email ? (
          <p id="contact-email-error" className={ERROR}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={LABEL}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${INPUT} resize-y`}
          placeholder="What would you like to talk about?"
        />
        {errors.message ? (
          <p id="contact-message-error" className={ERROR}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-6">
        <button type="submit" disabled={!endpoint || status === "submitting"} className={SUBMIT}>
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
      </div>

      <div aria-live="polite" className="mt-4 min-h-5 text-sm">
        {status === "success" ? (
          <p className="text-success">Thanks — your message has been sent.</p>
        ) : null}
        {submitError ? (
          <p role="alert" className="text-error">
            {submitError}
          </p>
        ) : null}
      </div>
    </form>
  );
}
