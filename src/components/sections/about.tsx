import { Portrait3D } from "@/components/portrait-3d"
import { getSite } from "@/lib/i18n"
import type { Lang } from "@/lib/i18n/langs"

export default function AboutSection({ lang }: { lang: Lang }) {
  const { t } = getSite(lang)

  return (
    <section id="about" className="bg-paper pb-10 pt-24 text-ink lg:pb-16 lg:pt-26">
      <div className="mx-auto grid max-w-[1200px] items-center gap-x-16 gap-y-10 px-[clamp(1.25rem,5vw,4rem)] md:grid-cols-[5fr_7fr] xl:px-0">
        <Portrait3D alt={t.about.photo} />
        <div>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
            {t.nav.about}
          </h2>
          <p className="mt-6 max-w-[36rem] text-xl leading-relaxed">{t.person.bio}</p>
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-2">
            {t.person.location}. {t.person.availability}.
          </p>
        </div>
      </div>
    </section>
  )
}
