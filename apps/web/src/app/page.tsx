import { ThemeToggle } from "./theme-toggle";
import { ArrowRight, ArrowUpRight, Check, Server } from "lucide-react";
import { DELIVERY } from "@/lib/site";
import { JoinButton, WaitlistDialog } from "./waitlist-dialog";
import { Why } from "./why";
import { Reveal } from "./reveal";


const marquee = [
  "Root access",
  "Germany",
  "Switzerland",
  "Finland",
  "Netherlands",
  "Telegram native",
  "No shared tenants",
  `Delivery ${DELIVERY}`,
  "Zero credentials kept",
];

const steps = [
  ["Choose", "Pick a plan and a region — Germany, Switzerland, Finland or the Netherlands."],
  ["Pay", "Check out once. Your order lands with our team instantly."],
  ["Receive", `We spin up the server and install the agent. You get access in ${DELIVERY}.`],
  ["Talk", "Message your agent from Telegram, or SSH in and make it your own."],
];

const features = [
  ["Dedicated server", "Your own Linux machine in a European datacenter. No noisy neighbours."],
  ["Agent preinstalled", "Configured, tested and running when you get the keys."],
  ["Telegram control", "Order, check server status and chat with your agent from one bot."],
  ["Full root access", "SSH in, install anything, change everything. It's your box."],
  ["Private by design", "We hand over the keys and keep none of your credentials.", "privacy"],
  ["Human support", "A real team when you get stuck — not a ticket queue."],
];

// Names, prices and specs are not confirmed yet. Fill them in here.
const plans = [1, 2, 3].map((n) => ({
  name: `Plan 0${n}`,
  price: "Price soon",
  spec: "Specs to be announced",
  featured: n === 2,
}));

const included = ["Dedicated Linux server", "Agent installed & configured", "Full root access", "Telegram agent chat"];

const nav = [
  ["#pricing", "Pricing"],
  ["#privacy", "Your privacy"],
  ["#how", "How it works"],
];

// Only links that lead somewhere. The design also lists pages that do not exist yet
// (dashboard, help, terms, privacy policy and others): add them here once built.
const footerColumns = [
  {
    title: "Product",
    links: [
      ["#pricing", "Plans & pricing"],
      ["#waitlist", "Get your agent"],
      ["#waitlist", "Early access"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["#features", "Delivery"],
      ["#how", "How it works"],
    ],
  },
  { title: "Company", links: [["#privacy", "Your privacy"]] },
];

const arrow = <ArrowRight size={14} aria-hidden="true" />;

function Brand() {
  return (
    <a href="#top" className="brand">
      <img src="/logo.svg" alt="" width={36} height={28} />
      VENDEL SPACE
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="header" id="top">
        <div className="container header-row">
          <Brand />
          <nav className="nav" aria-label="Main">
            {nav.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <JoinButton className="btn btn-primary">
              Get your agent
              <img src="/arrow-up-right.svg" alt="" width={16} height={16} />
            </JoinButton>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>
            Your own AI agent. <span>On your own server.</span>
          </h1>
          <p className="lead">
            A dedicated server with an AI agent already installed, delivered in {DELIVERY}. Full root access. Talk to it
            from Telegram.
          </p>
          <div className="actions">
            <JoinButton className="btn btn-primary btn-lg">Order your Agent server {arrow}</JoinButton>
            <a href="#how" className="btn btn-outline btn-lg">
              See how it works {arrow}
            </a>
          </div>

          <div className="demo" aria-label="Example of server status and a Telegram chat">
            <div className="terminal">
              <div className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <p className="muted">$ vendel status</p>
              <dl>
                {[
                  ["server", "your-server · Germany"],
                  ["state", "● online"],
                  ["cpu", "dedicated vCPU & RAM"],
                  ["access", "root · yours only"],
                  ["delivered", DELIVERY],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className={k === "state" ? "online" : undefined}>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="progress" />
              <p className="muted">
                $ <span className="caret" aria-hidden="true" />
              </p>
            </div>
            <div className="chat">
              <p className="chat-title">Telegram · @VendelAgentBot</p>
              <p className="msg me">Summarise my inbox and draft replies for anything urgent.</p>
              <p className="msg">Done. 3 urgent threads — drafts are ready for review.</p>
              <p className="msg me">Run the scraper every morning at 7.</p>
              <p className="msg">Scheduled. Running on your server, not ours.</p>
            </div>
          </div>
        </section>

        <div className="marquee">
          {/* Listed twice so the scroll loops without a gap. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {marquee.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>

        <Why delivery={DELIVERY} />

        <section className="band" id="how">
          <div className="section container">
            <p className="eyebrow">How it works</p>
            <h2>Four steps. Your own agent.</h2>
            <ol className="steps">
              {steps.map(([title, text], i) => (
                <li key={title}>
                  <span className="step-num">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section container" id="features">
          <p className="eyebrow">Features</p>
          <h2>
            Everything an agent <br />
            needs. Nothing it doesn&apos;t.
          </h2>
          <div className="features">
            <div className="delivery">
              <p className="mono muted"># delivery_time</p>
              <p className="delivery-value">{DELIVERY}</p>
              <p className="mono muted">from confirmed payment to your agent&apos;s first reply.</p>
              <div className="meter" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => (
                  <i key={i} style={{ opacity: 0.08 + (i % 12) * 0.072, animationDelay: `${(i % 12) * 0.15}s` }} />
                ))}
              </div>
            </div>
            <ul className="feature-list">
              {features.map(([title, text, id]) => (
                <li key={title} id={id}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pricing" id="pricing">
          <div className="section container">
            <p className="eyebrow">Pricing / Monthly plans</p>
            <h2>Your server. Your choice.</h2>
            <p className="sub">
              Every plan includes a dedicated server, Hermes or OpenClaw, full root access and delivery in {DELIVERY}.
            </p>
            <ul className="plans">
              {plans.map((plan, i) => (
                <li key={plan.name}>
                  <p className="plan-tag">
                    0{i + 1} / Agent VPS <Server size={16} aria-hidden="true" />
                  </p>
                  <h3>{plan.name}</h3>
                  <p className="muted">{plan.spec}</p>
                  <p className="price">
                    {plan.price} <span>/ month</span>
                  </p>
                  <ul>
                    {included.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <JoinButton className={`btn ${plan.featured ? "btn-primary" : "btn-outline"}`}>Choose plan {arrow}</JoinButton>
                </li>
              ))}
            </ul>
            <p className="fineprint">
              Plan names, prices and specifications are awaiting confirmation. Choosing a plan adds you to the waitlist;
              no payment is taken.
            </p>
          </div>
        </section>

        <section className="cta" id="waitlist">
          <p className="eyebrow">The next step</p>
          <h2>An agent that works on your terms.</h2>
          <p>Choose your server, or join the early list.</p>
          <div className="actions">
            <JoinButton className="btn btn-primary btn-cta">Order your agent {arrow}</JoinButton>
            <JoinButton className="btn btn-outline btn-cta">Join waitlist</JoinButton>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Brand />
              <p className="muted">
                Your server.
                <br />
                Your agent. Your control.
              </p>
              <JoinButton className="footer-join">
                Make it yours
                <ArrowUpRight size={14} aria-hidden="true" />
              </JoinButton>
            </div>
            {footerColumns.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <p className="eyebrow">{title}</p>
                {links.map(([href, label]) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
          <p className="wordmark" aria-hidden="true">
            VENDEL SPACE
          </p>
          <div className="legal">
            <span>© 2026 Vendel Space</span>
            <span>The agent, one step at a time.</span>
          </div>
        </div>
      </footer>

      <WaitlistDialog />
      <Reveal />
    </>
  );
}
