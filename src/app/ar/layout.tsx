import { B612, IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic, Source_Sans_3 } from "next/font/google"
import { SiteShell } from "@/components/site-shell"
import { getMetadata } from "@/lib/i18n"

// Without a fallback of their own, so that Arabic letters reach the Arabic fonts
const b612 = B612({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-b612-latin",
  adjustFontFallback: false,
})
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans-latin",
  adjustFontFallback: false,
})
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi" })
const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-plex-arabic",
})

export const metadata = getMetadata("ar")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell
      lang="ar"
      fonts={`${b612.variable} ${sourceSans.variable} ${kufi.variable} ${plex.variable}`}
    >
      {children}
    </SiteShell>
  )
}
