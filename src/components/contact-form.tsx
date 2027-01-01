"use client"

import { useActionState } from "react"
import { sendContactMessage, type ContactState } from "@/app/actions/contact"
import { PERSONAL_INFO } from "@/lib/data"

const INITIAL: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
}

const LABEL = "mb-2 block font-display text-base"
const INPUT =
  "block w-full rounded-[4px] border border-line! bg-paper px-4 text-[1.0625rem] text-ink"

async function submit(_previous: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await sendContactMessage(formData)
  } catch {
    // The request never reached the server, for example when offline
    return {
      status: "failed",
      values: {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
      },
    }
  }
}

export function ContactForm() {
  const [state, action, isPending] = useActionState(submit, INITIAL)
  const { status, values } = state

  return (
    <form action={action} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className={LABEL}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          defaultValue={values.name}
          maxLength={100}
          required
          className={`${INPUT} h-12`}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className={LABEL}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          maxLength={254}
          required
          className={`${INPUT} h-12`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className={LABEL}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          defaultValue={values.message}
          maxLength={5000}
          required
          className={`${INPUT} resize-y py-3 leading-relaxed`}
        />
      </div>

      <div hidden>
        <label htmlFor="contact-website">Leave this empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-12 cursor-pointer items-center rounded-[4px] bg-route px-6 font-display text-base font-bold text-on-route transition-colors duration-150 hover:bg-ink hover:text-paper disabled:cursor-wait disabled:bg-ink-2 disabled:text-paper"
        >
          {isPending ? "Sending…" : "Send message"}
        </button>
        <div role="status" className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed empty:hidden">
          {!isPending && status === "sent" && (
            <p>Message sent. I&apos;ll reply to the email address you gave.</p>
          )}
          {!isPending && status === "invalid" && (
            <p>
              Not sent. Check that your name and message are filled in and that
              your email address is complete.
            </p>
          )}
          {!isPending && status === "failed" && (
            <p>
              Not sent. Your message is still in the form. Try again, or write
              to{" "}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-route underline underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
