import { ExperienceRoute } from "@/components/experience-route"

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-mist pb-16 pt-24 text-ink lg:py-26">
      <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] xl:px-0">
        <h2 className="mb-10 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em] lg:mb-16">
          Experience
        </h2>
        <ExperienceRoute />
      </div>
    </section>
  )
}
