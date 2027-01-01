import { B612, Source_Sans_3 } from "next/font/google"

const b612 = B612({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-b612" })
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" })

export const LATIN_FONTS = `${b612.variable} ${sourceSans.variable}`
