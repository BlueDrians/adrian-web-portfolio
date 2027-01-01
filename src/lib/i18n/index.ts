import type { Metadata } from "next"
import {
  CERTIFICATIONS,
  EXPERIENCES,
  GITHUB_REPOS,
  PROJECTS,
  SITE_URL,
  SKILL_CATEGORIES,
} from "@/lib/data"
import { ar } from "./ar"
import { en, type Text } from "./en"
import { id } from "./id"
import { LANGUAGES, pathOf, type Lang } from "./langs"

const TEXTS: Record<Lang, Text> = { en, id, ar }

/** Everything a page shows, in one language. Plain data, so it can be handed
    to client components without sending them the other languages. */
export function getSite(lang: Lang) {
  const text = TEXTS[lang]
  const { jobs, work, repos, skillGroups, skillNames, ...t } = text
  const name = (skill: string) => skillNames[skill] ?? skill
  return {
    lang,
    t,
    jobs: EXPERIENCES.map((job) => ({
      ...job,
      ...jobs[job.id],
      technologies: job.technologies.map(name),
    })),
    projects: PROJECTS.map((project) => ({ ...project, ...work[project.id] })),
    skills: SKILL_CATEGORIES.map((category) => ({
      id: category.id,
      label: skillGroups[category.id] ?? category.label,
      names: category.skills.map((skill) => name(skill.name)),
    })),
    repos: GITHUB_REPOS.map((repo) => ({ ...repo, description: repos[repo.name] ?? repo.description })),
    certifications: CERTIFICATIONS.map(({ id, name, credentialUrl, expiryDate }) => ({
      id, name, credentialUrl, expiryDate,
    })),
  }
}

export type Site = ReturnType<typeof getSite>

export function getMetadata(lang: Lang): Metadata {
  const { title, socialTitle, description } = TEXTS[lang].meta
  const path = pathOf(lang)
  return {
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(LANGUAGES.map((item) => [item.lang, item.path])),
        "x-default": pathOf("en"),
      },
    },
    title,
    description,
    keywords: [
      "Cloud Architect", "Google Cloud", "GCP", "Terraform", "Kubernetes", "Cloud Migration", "AI",
      "Machine Learning",
    ],
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "Adrian Maulana Yusup Portfolio",
      locale: { en: "en_US", id: "id_ID", ar: "ar_AR" }[lang],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: socialTitle, description },
    robots: "index, follow",
    // Stops the browser from offering its own translation
    other: { google: "notranslate" },
  }
}
