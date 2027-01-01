import { ContactForm } from "@/components/contact-form"
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/data"
import { getSite } from "@/lib/i18n"
import type { Lang } from "@/lib/i18n/langs"

const LINKS = [
  { label: "WhatsApp", href: "https://wa.me/6285282621938" },
  ...SOCIAL_LINKS.filter((link) => link.platform !== "Email")
    .map((link) => ({ label: link.platform, href: link.url }))
    .reverse(),
]

const LINK =
  "inline-flex min-h-11 items-center font-display text-route underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"

export default function ContactSection({ lang }: { lang: Lang }) {
  const { t } = getSite(lang)

  return (
    <section id="contact" className="bg-mist pb-16 pt-24 text-ink lg:py-26">
      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-12 px-[clamp(1.25rem,5vw,4rem)] lg:grid-cols-[5fr_7fr] xl:px-0">
        <div>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
            {t.nav.contact}
          </h2>
          <p className="mt-4 max-w-[26rem] text-xl leading-normal">
            {t.contact.intro}
          </p>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className={`${LINK} mt-6 text-lg [overflow-wrap:anywhere]`}
          >
            {PERSONAL_INFO.email}
          </a>
          <ul className="mt-2 flex flex-wrap gap-x-8">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK} text-base`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
