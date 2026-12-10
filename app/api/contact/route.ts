
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  // Verify request content type.
  const contentType = request.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  // Reject unusually large requests.
  const contentLength = Number(
    request.headers.get("content-length") || 0
  );

  if (contentLength > 12000) {
    return NextResponse.json(
      { error: "Request is too large." },
      { status: 413 }
    );
  }

  // Read JSON.
  let body: ContactPayload;

  try {
    const parsed: unknown = await request.json();

    if (
      parsed === null ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    body = parsed as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Clean values.
  const name =
    typeof body.name === "string" ? body.name.trim() : "";

  const email =
    typeof body.email === "string" ? body.email.trim() : "";

  const message =
    typeof body.message === "string"
      ? body.message.trim()
      : "";

  // Validate name.
  if (
    name.length < 2 ||
    name.length > 80 ||
    /[\r\n]/.test(name)
  ) {
    return NextResponse.json(
      { error: "Please enter a valid name." },
      { status: 400 }
    );
  }

  // Validate email.
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json(
      { error: "Please enter a valid email." },
      { status: 400 }
    );
  }

  // Validate message.
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        error: "Message must be between 10 and 4000 characters.",
      },
      { status: 400 }
    );
  }

  // Save message in Supabase.
  try {
    const supabase = await createClient();

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        name,
        email,
        message,
      });

    if (insertError) {
      console.error(
        "Supabase contact message insert error:",
        insertError
      );

      return NextResponse.json(
        { error: "Unable to save your message. Please try again." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Contact message database error:", error);

    return NextResponse.json(
      { error: "Unable to save your message. Please try again." },
      { status: 500 }
    );
  }

  // Send notification email (optional).
  // The message is already saved, so email failure
  // must not make the visitor submit it again.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.warn(
      "Contact message saved, but email notification is not configured."
    );

    return NextResponse.json({
      ok: true,
      emailSent: false,
    });
  }

  try {
    const resend = new Resend(apiKey);

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (result.error) {
      console.error("Resend email error:", result.error);

      return NextResponse.json({
        ok: true,
        emailSent: false,
      });
    }

    return NextResponse.json({
      ok: true,
      emailSent: true,
    });
  } catch (error) {
    console.error("Resend notification error:", error);

    return NextResponse.json({
      ok: true,
      emailSent: false,
    });
  }
}
