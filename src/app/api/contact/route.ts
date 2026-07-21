import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const { name, email, subject, message } = parsed.data;

  // 1) Best-effort persistence (skips cleanly if no database is configured).
  if (process.env.DATABASE_URL) {
    try {
      const { db } = await import("@/lib/db");
      await db.contactMessage.create({ data: { name, email, subject, message } });
    } catch (err) {
      console.error("[contact] persist failed:", err);
    }
  }

  // 2) Best-effort email via Resend (no SDK needed — plain REST).
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });
    } catch (err) {
      console.error("[contact] email failed:", err);
    }
  }

  // 3) Best-effort Google Sheets via an Apps Script web-app webhook.
  if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
    try {
      await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: new Date().toISOString(),
          name,
          email,
          subject,
          message,
        }),
      });
    } catch (err) {
      console.error("[contact] sheets failed:", err);
    }
  }

  if (
    !process.env.DATABASE_URL &&
    !process.env.RESEND_API_KEY &&
    !process.env.GOOGLE_SHEETS_WEBHOOK_URL
  ) {
    console.info("[contact] received (dev, no sink configured):", {
      name,
      email,
      subject,
    });
  }

  return NextResponse.json({ ok: true });
}
