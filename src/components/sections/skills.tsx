import { SKILL_CATEGORIES } from "@/lib/data"

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-paper pb-16 pt-24 text-ink lg:pb-26">
      <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] xl:px-0">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
          Skills
        </h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id}>
              <dt className="font-display text-lg font-bold leading-snug">
                {category.label}
              </dt>
              <dd className="mt-2 text-[1.0625rem] leading-relaxed text-ink-2">
                {category.skills.map((skill) => skill.name).join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
