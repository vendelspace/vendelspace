import { WaitlistForm } from "./waitlist-form";

export default function Home() {
  return (
    <main className="wrap">
      <span className="badge">Vendel Space</span>
      <h1>Your AI agent, already running on its own server.</h1>
      <p className="sub">
        No buying a VPS. No setup. Get a pre-configured agent box and start working in minutes.
      </p>
      <WaitlistForm />
    </main>
  );
}
