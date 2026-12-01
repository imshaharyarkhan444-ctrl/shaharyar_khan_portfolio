import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW = 60 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (limited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    const { name, email, message, website } = await req.json();

    // Honeypot: real users never fill this hidden field.
    if (typeof website === "string" && website.length > 0) return NextResponse.json({ ok: true });

    const ok =
      typeof name === "string" && name.trim().length > 0 && name.length <= 80 &&
      typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120 &&
      typeof message === "string" && message.trim().length > 0 && message.length <= 2000;

    if (!ok) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

    const user = process.env.MAIL_USER?.trim();
    // Gmail shows app passwords as "abcd efgh ijkl mnop"; the spaces are not part of it.
    const pass = process.env.MAIL_PASS?.replace(/\s+/g, "");

    if (!user || !pass) {
      console.error("[contact] MAIL_USER or MAIL_PASS is missing. Check .env.local (or Vercel env vars) and restart the server.");
      return NextResponse.json({ error: "Mail is not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `Portfolio <${user}>`,
      to: user,
      replyTo: email,
      subject: `Portfolio message from ${clean(name)}`,
      text: `From: ${clean(name)} <${email}>\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // Shows the real reason in the terminal (never sent to the browser).
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}