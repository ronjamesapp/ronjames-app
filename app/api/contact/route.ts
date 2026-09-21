import { NextResponse } from "next/server";

// Contact form endpoint.
// MVP: forwards via Resend if RESEND_API_KEY is set, otherwise just logs and 200s
// so the form is functional out of the box. Wire Resend (free tier) for real delivery.

export const runtime = "edge";

type Payload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  interest?: string;
  message?: string;
};

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { firstName, lastName, email, interest, message } = body;
  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  const subject = `New ronjames.app contact: ${firstName} ${lastName}`;
  const text = [
    `From: ${firstName} ${lastName} <${email}>`,
    `Interest: ${interest ?? "(unspecified)"}`,
    "",
    message,
  ].join("\n");

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "rj@ronjames.app";
  const from = process.env.CONTACT_FROM_EMAIL || "site@ronjames.app";

  if (resendKey) {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject,
        text,
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error("Resend error:", resp.status, errText);
      return NextResponse.json({ ok: false }, { status: 502 });
    }
  } else {
    // No mail provider configured yet — log so it shows in Vercel runtime logs.
    console.log("[contact-form]", subject, "\n", text);
  }

  return NextResponse.json({ ok: true });
}
