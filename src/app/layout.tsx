import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navigation from "@/components/navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://adrianmaulanayusup.dev"),
  title: "D's Web Portfolio",
  description:
    "Cloud Engineer / Architect passionate about secure, scalable cloud solutions. 9x Google Cloud certified. Try to be an adaptable person",
  keywords: [
    "Cloud Architect",
    "Google Cloud",
    "GCP",
    "Terraform",
    "Kubernetes",
    "Cloud Migration",
    "AI",
    "Machine Learning",
  ],
  openGraph: {
    title: "Adrian Maulana Yusup | Cloud Engineer | Cloud Architect",
    description:
          "Cloud Engineer / Architect passionate about secure, scalable cloud solutions. 9x Google Cloud certified. Try to be an adaptable person",
    url: "https://adrianmaulanayusup.dev",
    siteName: "Adrian Maulana Yusup Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adrian Maulana Yusup | Cloud Engineer | Cloud Architect",
    description: "Cloud Engineer / Architect passionate about secure, scalable cloud solutions. 9x Google Cloud certified. Try to be an adaptable person",
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adrian Maulana Yusup",
  url: "https://adrianmaulanayusup.dev",
  jobTitle: "Cloud Architect | Cloud Engineer",
  description:
    "Cloud Engineer / Architect passionate about secure, scalable cloud solutions. 9x Google Cloud certified. Try to be an adaptable person",
  sameAs: [
    "https://github.com/BlueDrians",
    "https://www.linkedin.com/in/adrian-maulana-yusup-27aa58234",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
