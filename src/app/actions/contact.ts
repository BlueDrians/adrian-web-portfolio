"use server"

import { PERSONAL_INFO } from "@/lib/data"

export interface ContactState {
  status: "idle" | "sent" | "invalid" | "failed"
  /** Put back into the form when the message was not sent. */
  values: { name: string; email: string; message: string }
}

const EMPTY = { name: "", email: "", message: "" }
const EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/

function read(formData: FormData, field: string) {
  const value = formData.get(field)
  // Forms send line breaks as two characters, but maxLength counts one
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : ""
}

export async function sendContactMessage(formData: FormData): Promise<ContactState> {
  // People never see this field. Bots that fill it get no hint that it failed.
  if (read(formData, "website")) return { status: "sent", values: EMPTY }

  const values = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  }

  // Same limits as the inputs in contact-form.tsx
  const isValid =
    values.name.length > 0 &&
    values.name.length <= 100 &&
    values.email.length <= 254 &&
    EMAIL.test(values.email) &&
    values.message.length > 0 &&
    values.message.length <= 5000
  if (!isValid) return { status: "invalid", values }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, see README.md")
    return { status: "failed", values }
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO || PERSONAL_INFO.email,
        reply_to: values.email,
        subject: `Portfolio message from ${values.name.replace(/\s+/g, " ")}`,
        text: `${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) {
      console.error(`Contact form: Resend answered ${response.status}`)
      return { status: "failed", values }
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend", error)
    return { status: "failed", values }
  }

  return { status: "sent", values: EMPTY }
}
