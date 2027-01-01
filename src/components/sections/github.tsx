import { ContributionChart } from "@/components/contribution-chart"
import { PERSONAL_INFO } from "@/lib/data"
import { getContributions } from "@/lib/github"
import { getSite } from "@/lib/i18n"
import type { Lang } from "@/lib/i18n/langs"

const PROFILE = `https://github.com/${PERSONAL_INFO.github}`

export default async function GitHubSection({ lang }: { lang: Lang }) {
  const site = getSite(lang)
  const { t, repos } = site
  const calendar = await getContributions()

  return (
    <section id="github" className="bg-dawn pb-16 pt-24 text-ink lg:py-26">
      <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] xl:px-0">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.01em]">
          {t.nav.github}
        </h2>

        {calendar && (
          <div className="mt-8">
            <ContributionChart calendar={calendar} site={site} />
          </div>
        )}

        <ul className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-y-12">
          {repos.map((repo) => (
            <li key={repo.name}>
              <h3 className="font-display text-lg font-bold leading-snug">
                <a
                  href={`${PROFILE}/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-route underline decoration-1 underline-offset-[6px] [overflow-wrap:anywhere] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"
                >
                  {repo.name}
                </a>
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed">{repo.description}</p>
              <p className="mt-1 text-base text-ink-2">{repo.language}</p>
            </li>
          ))}
        </ul>

        <a
          href={PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-11 items-center font-display text-base text-route underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-[3px]"
        >
          {t.githubProfile}
        </a>
      </div>
    </section>
  )
}
