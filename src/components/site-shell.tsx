import "@/app/globals.css"
import Navigation from "@/components/navigation"
import { SiteProvider } from "@/components/site-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SITE_URL } from "@/lib/data"
import { getSite } from "@/lib/i18n"
import { pathOf, type Lang } from "@/lib/i18n/langs"

/** The document around every page. Each language has its own root layout that
    calls this with its fonts. */
export function SiteShell({
  lang,
  fonts,
  children,
}: {
  lang: Lang
  fonts: string
  children: React.ReactNode
}) {
  const site = getSite(lang)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adrian Maulana Yusup",
    url: new URL(pathOf(lang), SITE_URL).href,
    jobTitle: "Cloud Architect | Cloud Engineer",
    description: site.t.meta.description,
    sameAs: [
      "https://github.com/BlueDrians",
      "https://www.linkedin.com/in/adrian-maulana-yusup-27aa58234",
    ],
  }

  return (
    // The site has its own translations. Automatic ones turn names and terms
    // such as API Gateway into something odd, so browsers are asked not to.
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      translate="no"
      suppressHydrationWarning
      className={`${fonts} notranslate`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <SiteProvider site={site}>
            <Navigation />
            {children}
          </SiteProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
