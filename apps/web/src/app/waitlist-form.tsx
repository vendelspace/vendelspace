"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setState("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "Something went wrong");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("idle");
    }
  }

  if (state === "done") return <p className="ok">You're on the list. We'll be in touch soon.</p>;

  return (
    <form onSubmit={onSubmit} className="form">
      <input name="name" placeholder="Name" required minLength={2} maxLength={80} autoComplete="name" />
      <input name="email" type="email" placeholder="Email" required maxLength={120} autoComplete="email" />
      <input name="phone" type="tel" placeholder="Phone (+998…)" required maxLength={30} autoComplete="tel" />
      {/* Honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button disabled={state === "loading"}>{state === "loading" ? "Joining…" : "Join the waitlist"}</button>
      {error && <p className="err" role="alert">{error}</p>}
    </form>
  );
}
