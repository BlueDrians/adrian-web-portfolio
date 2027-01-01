import { PERSONAL_INFO } from "@/lib/data"
import { getSite } from "@/lib/i18n"
import type { Lang } from "@/lib/i18n/langs"

const LINK =
  "inline-flex min-h-11 items-center text-route underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"

export default function FooterSection({ lang }: { lang: Lang }) {
  const { t } = getSite(lang)

  return (
    <footer className="bg-paper pb-24 pt-8 text-base text-ink-2 sm:pb-28">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start justify-between gap-x-16 gap-y-4 px-[clamp(1.25rem,5vw,4rem)] xl:px-0">
        <div>
          <p className="flex min-h-11 items-center">
            <bdi>
              © {new Date().getFullYear()} {PERSONAL_INFO.name}
            </bdi>
          </p>
          <p>{t.footer.built}</p>
        </div>
        <a href="#" className={`${LINK} font-display`}>
          {t.footer.top}
        </a>
      </div>
    </footer>
  )
}
