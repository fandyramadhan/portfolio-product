import "lenis/dist/lenis.css";
import "./globals.css";
import { Inter, Belanosima, Dancing_Script, JetBrains_Mono } from "next/font/google";
import { site, hero, socials } from "@/data/content";
import { SITE_URL } from "@/data/site-url";

// Only the weights the site actually uses. Fonts that never appear above the
// fold are not preloaded, so they don't compete with the first paint.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const belanosima = Belanosima({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-belanosima",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-dancing",
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const title = `${site.brand} — ${site.role}`;
const description =
  "Portfolio of a product designer & engineer who designs and builds digital products end-to-end — UX research, UI, design systems and production-ready frontend.";
const ogDescription =
  "Designing and building digital products end-to-end — from research to production-ready code.";
const sameAs = socials.map((s) => s.href).filter((h) => h.startsWith("http"));

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: site.brand,
  authors: [{ name: site.brand, url: SITE_URL }],
  creator: site.brand,
  keywords: [
    "product designer",
    "UI/UX designer",
    "design systems",
    "frontend engineer",
    "React",
    "Next.js",
    "portfolio",
    site.location,
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.brand,
    locale: "en_US",
    title,
    description: ogDescription,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.brand} — ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: ogDescription,
    images: ["/og-image.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#010102",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.brand,
      description,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: site.brand,
      jobTitle: site.role,
      description: hero.intro,
      url: SITE_URL,
      email: `mailto:${site.email}`,
      image: `${SITE_URL}/assets/img-hero.webp`,
      address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
      knowsAbout: ["Product Design", "UI/UX", "Design Systems", "Prototyping", "React", "Next.js", "UX Research"],
      sameAs,
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${belanosima.variable} ${dancingScript.variable} ${mono.variable} font-inter bg-hero`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
