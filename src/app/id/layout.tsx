import { SiteShell } from "@/components/site-shell"
import { LATIN_FONTS } from "@/lib/fonts"
import { getMetadata } from "@/lib/i18n"

export const metadata = getMetadata("id")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell lang="id" fonts={LATIN_FONTS}>
      {children}
    </SiteShell>
  )
}
