import { Check, Cpu, KeyRound, MessageSquare, Server, SquareTerminal } from "lucide-react";

const bars = [28, 41, 54, 67, 40, 53, 66, 39, 52, 65, 38, 51, 64, 37, 50, 63, 36, 49, 62, 35, 48, 61];
const path = ["Order confirmed", "Server provisioned", "Agent installed", "Telegram handover"];

export function Why({ delivery }: { delivery: string }) {
  return (
    <section className="section container" id="why">
      <div className="center">
        <p className="eyebrow">Why Vendel</p>
        <h2>
          Your agent deserves
          <br />a space of its own.
        </h2>
        <p className="sub">Less setup. More control. A dedicated home for the work that matters.</p>
      </div>

      <ul className="bento">
        <li>
          <div className="art" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div className="rack" key={i}>
                <Server size={20} />
                <span />
                <i />
              </div>
            ))}
            <p className="caption">One server. Only yours.</p>
          </div>
          <h3>It&apos;s actually yours.</h3>
          <p>Your own dedicated server. Full root access. We hand over the keys and keep no credentials.</p>
        </li>

        <li className="raised">
          <div className="art mini-chat" aria-hidden="true">
            <p className="mini-head">
              <span className="mini-logo">
                <img src="/logo.svg" alt="" width={20} height={16} />
              </span>
              Your agent / Telegram
            </p>
            <p className="msg me">Is my server ready?</p>
            <p className="msg">All set. What shall we work on?</p>
            <p className="connected">
              <Check size={12} /> Connected to your server
            </p>
          </div>
          <h3>One chat away.</h3>
          <p>No new interface to learn. Talk to your agent from Telegram, with your server working behind the scenes.</p>
        </li>

        <li>
          <div className="art" aria-hidden="true">
            <p className="mini-head spread">
              Dedicated resources <Cpu size={16} />
            </p>
            <div className="bars">
              {bars.map((height, i) => (
                <i key={i} style={{ height, opacity: i < 14 ? 1 : 0.25 }} />
              ))}
            </div>
            <p className="caption left">Your workload. Your space.</p>
          </div>
          <h3>Room to do more.</h3>
          <p>A dedicated home for your agent&apos;s tools, workflows and memory. Not a shared chat session.</p>
        </li>

        <li>
          <div className="art hub" aria-hidden="true">
            <MessageSquare size={16} />
            <SquareTerminal size={16} />
            <Cpu size={28} className="core" />
            <KeyRound size={16} />
            <Server size={16} />
          </div>
          <h3>Built to be made yours.</h3>
          <p>Choose Hermes or OpenClaw. SSH in, connect your tools, and shape your agent around the way you work.</p>
        </li>

        <li className="wide">
          <ol className="art path" aria-hidden="true">
            {path.map((step) => (
              <li key={step}>
                <Check size={12} /> {step}
              </li>
            ))}
          </ol>
          <h3>A clear path. Ready in {delivery}.</h3>
          <p>
            From confirmed payment to your agent&apos;s first reply. We set up the server, install your agent, and send
            your access instructions.
          </p>
        </li>
      </ul>
    </section>
  );
}
