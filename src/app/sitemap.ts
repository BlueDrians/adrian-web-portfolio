import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/data"
import { LANGUAGES } from "@/lib/i18n/langs"

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LANGUAGES.map(({ lang, path }) => [lang, new URL(path, SITE_URL).href]),
  )
  return LANGUAGES.map(({ lang }) => ({
    url: languages[lang],
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: lang === "en" ? 1 : 0.8,
    alternates: { languages },
  }))
}
