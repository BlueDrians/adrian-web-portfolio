"use client"

import { useActionState } from "react"
import { sendContactMessage, type ContactState } from "@/app/actions/contact"
import { useSite } from "@/components/site-provider"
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
  const t = useSite().t.contact
  const [beforeEmail, afterEmail] = t.failed.split("{email}")

  return (
    <form action={action} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className={LABEL}>
          {t.name}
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
          {t.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          defaultValue={values.email}
          maxLength={254}
          required
          className={`${INPUT} h-12 rtl:text-right`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className={LABEL}>
          {t.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          dir="auto"
          rows={6}
          defaultValue={values.message}
          maxLength={5000}
          required
          className={`${INPUT} resize-y py-3 leading-relaxed`}
        />
      </div>

      <div hidden>
        <label htmlFor="contact-website">{t.trap}</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-12 cursor-pointer items-center rounded-[4px] bg-route px-6 font-display text-base font-bold text-on-route transition-colors duration-150 hover:bg-ink hover:text-paper disabled:cursor-wait disabled:bg-ink-2 disabled:text-paper"
        >
          {isPending ? t.sending : t.send}
        </button>
        <div role="status" className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed empty:hidden">
          {!isPending && status === "sent" && (
            <p>{t.sent}</p>
          )}
          {!isPending && status === "invalid" && (
            <p>{t.invalid}</p>
          )}
          {!isPending && status === "failed" && (
            <p>
              {beforeEmail}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-route underline underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
              {afterEmail}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
