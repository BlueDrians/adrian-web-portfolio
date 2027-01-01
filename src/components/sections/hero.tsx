import Image from "next/image"
import { CareerRoute } from "@/components/career-route"
import { PERSONAL_INFO } from "@/lib/data"

const RESUME_URL = "/resume/Adrian%20Maulana%20Yusup%20-%20Resume.pdf"

export default function HeroSection() {
  return (
    <section className="hero relative isolate overflow-hidden bg-paper text-ink">
      <Image
        src="/images/bromo-sunrise.jpg"
        alt="Sunrise over Mount Bromo and Mount Semeru in East Java, seen from the air"
        width={2880}
        height={2303}
        preload
        sizes="max(100vw, 1180px)"
        className="hero-photo"
      />

      <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] pt-24 xl:px-0">
        <h1 className="text-balance font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
          {PERSONAL_INFO.name}
        </h1>
        <p className="mt-5 max-w-[34rem] text-xl leading-normal">
          I design secure, scalable systems on Google Cloud, backed by nine
          Google Cloud certifications.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a
            href="#projects"
            className="inline-flex h-12 items-center rounded-[4px] bg-route px-6 font-display text-base font-bold text-on-route transition-colors duration-150 hover:bg-ink hover:text-paper"
          >
            View projects
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex h-12 items-center font-display text-base underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"
          >
            Download resume
          </a>
        </div>
      </div>

      <div className="hero-night night mt-60 text-ink lg:mt-40">
        <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] pb-12 xl:px-0">
          <CareerRoute />
        </div>
      </div>
    </section>
  )
}
