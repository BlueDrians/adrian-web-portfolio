import { ArchitectureRoute } from "@/components/architecture-route"
import { ProjectDialog } from "@/components/project-dialog"
import { PERSONAL_INFO } from "@/lib/data"
import { getSite } from "@/lib/i18n"
import { fill } from "@/lib/i18n/format"
import type { Lang } from "@/lib/i18n/langs"

const CONTAINER = "mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] xl:px-0"

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const { t, projects } = getSite(lang)
  const [lead, ...others] = projects

  return (
    <section id="projects" className="bg-paper text-ink">
      <div className="bg-mist pb-16 pt-24 lg:py-26">
        <div className={CONTAINER}>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
            {t.nav.projects}
          </h2>

          <article className="mt-10 lg:mt-16">
            <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
              <div>
                <h3 className="text-balance font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight">
                  {lead.title}
                </h3>
                <p className="mt-4 max-w-[36rem] text-xl leading-normal">
                  {lead.description}
                </p>
                <ProjectDialog project={lead}>
                  <button
                    type="button"
                    aria-label={fill(t.projects.detailsOf, { title: lead.title })}
                    className="mt-4 inline-flex h-12 cursor-pointer items-center font-display text-base text-route underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"
                  >
                    {t.projects.details}
                  </button>
                </ProjectDialog>
              </div>
              <ul className="list-disc space-y-3 ps-5 text-[1.0625rem] leading-normal marker:text-line lg:pt-2">
                {lead.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            {lead.architecture && (
              <div className="mt-10 lg:mt-16">
                <ArchitectureRoute architecture={lead.architecture} />
              </div>
            )}
          </article>
        </div>
      </div>

      <div className={`${CONTAINER} pb-16 pt-6 lg:pb-26 lg:pt-10`}>
        <ul>
          {others.map((project) => (
            <li
              key={project.id}
              className="group relative grid gap-x-16 gap-y-6 border-b border-line/40! py-10 lg:grid-cols-[7fr_5fr] lg:py-12"
            >
              <div>
                <h3 className="text-balance font-display text-[1.375rem] font-bold leading-tight">
                  <ProjectDialog project={project}>
                    <button
                      type="button"
                      className="cursor-pointer text-start underline decoration-line decoration-1 underline-offset-[6px] transition-[text-decoration-color,text-decoration-thickness] duration-150 after:absolute after:inset-0 group-hover:decoration-route group-hover:decoration-[3px]"
                    >
                      {project.title}
                    </button>
                  </ProjectDialog>
                </h3>
                <p className="mt-3 max-w-[38rem] text-[1.0625rem] leading-relaxed">
                  {project.description}
                </p>
                <p className="mt-3 max-w-[38rem] text-base leading-normal text-ink-2">
                  {project.techStack.join(t.comma)}
                </p>
              </div>
              {project.architecture && (
                <ArchitectureRoute
                  architecture={project.architecture}
                  layout="vertical"
                  quiet
                />
              )}
            </li>
          ))}
        </ul>

        <a
          href={`https://github.com/${PERSONAL_INFO.github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center font-display text-base text-route underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"
        >
          {t.githubProfile}
        </a>
      </div>
    </section>
  )
}
