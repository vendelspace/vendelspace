import { NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { sendLeadToTelegram } from "@/lib/telegram";

export const runtime = "nodejs";

const allowedOrigins = () =>
  (process.env.ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || !allowedOrigins().includes(origin)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const raw = await req.text();
  if (raw.length > 2000) return NextResponse.json({ error: "Payload too large" }, { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(json);
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots learn nothing.
    if (json && typeof json === "object" && (json as Record<string, unknown>).website) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const { name, email, phone } = parsed.data;
  try {
    await sendLeadToTelegram({ name, email, phone });
  } catch (err) {
    console.error("waitlist: telegram failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
