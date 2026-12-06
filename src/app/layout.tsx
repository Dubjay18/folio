import { SITE } from "@/data/site";
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource/monaspace-neon/400.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.fullName, url: SITE.url }],
  creator: SITE.fullName,
  keywords: [
    "Yanfunmi Jeje",
    "Jay",
    "software engineer",
    "applied AI engineer",
    "AI agents",
    "Go",
    "TypeScript",
    "Next.js",
    "React Native",
    "fullstack engineer",
    "Lagos",
    "Nigeria",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon/favicon-32x32.png", sizes: "32x32" }],
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: "/",
    siteName: `${SITE.fullName} (${SITE.name})`,
    locale: "en_US",
    type: "profile",
    firstName: "Yanfunmi",
    lastName: "Jeje",
    username: "Dubjay18",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, creator: SITE.twitter },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
