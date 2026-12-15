"use client";

import { useEffect, useRef, useState } from "react";
import { waitlistSchema } from "@/lib/validation";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name", max: 80 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", max: 120 },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "+998 90 123 45 67", max: 30 },
] as const;

type Errors = Partial<Record<string, string>>;

export function WaitlistForm() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [email, setEmail] = useState("");
  const done = useRef<HTMLDivElement>(null);

  // The form unmounts on success, so move focus to the confirmation.
  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setFormError("");

    // Same rules as the API, so mistakes show next to the field without a round trip.
    // A filled honeypot is left for the server to handle.
    const parsed = waitlistSchema.omit({ website: true }).safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = fields.find((f) => next[f.name]);
      if (first) form.querySelector<HTMLInputElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setErrors({});
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {
        throw new Error("Couldn't reach the server. Check your connection and try again.");
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
      setEmail(parsed.data.email);
      setState("done");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="success" ref={done} tabIndex={-1} role="status">
        <span className="check" aria-hidden="true">
          ✓
        </span>
        <h3>You&apos;re on the list.</h3>
        <p>
          We&apos;ll be in touch at <strong>{email}</strong>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      {fields.map((f) => (
        <div className="field" key={f.name}>
          <label htmlFor={f.name}>{f.label}</label>
          <input
            id={f.name}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            maxLength={f.max}
            required
            aria-invalid={errors[f.name] ? true : undefined}
            aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            onChange={() => errors[f.name] && setErrors((prev) => ({ ...prev, [f.name]: undefined }))}
          />
          {errors[f.name] && (
            <p className="err" id={`${f.name}-error`}>
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}
      {/* Honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {formError && (
        <p className="err form-error" role="alert">
          {formError}
        </p>
      )}
      <button className="btn btn-primary" disabled={state === "loading"}>
        {state === "loading" ? "Joining…" : "Join the waitlist →"}
      </button>
    </form>
  );
}
