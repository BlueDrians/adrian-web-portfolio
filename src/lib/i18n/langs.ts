export type Lang = "en" | "id" | "ar"

/** In the order of the language picker. "short" is what the picker shows. */
export const LANGUAGES: { lang: Lang; path: string; name: string; short: string }[] = [
  { lang: "en", path: "/", name: "English", short: "EN" },
  { lang: "id", path: "/id", name: "Bahasa Indonesia", short: "ID" },
  { lang: "ar", path: "/ar", name: "العربية", short: "عربي" },
]

export const pathOf = (lang: Lang) => LANGUAGES.find((item) => item.lang === lang)!.path
