import "lenis/dist/lenis.css";
import "./globals.css";
import { Inter, Belanosima, Dancing_Script, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const belanosima = Belanosima({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-belanosima",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "CODESIGN — Product Designer & Engineer",
  description:
    "Portfolio of a product designer & engineer who designs and builds digital products end-to-end — UX research, UI, design systems and production-ready frontend.",
  openGraph: {
    title: "CODESIGN — Product Designer & Engineer",
    description:
      "Designing and building digital products end-to-end — from research to production-ready code.",
    images: ["/assets/projects/orbit.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>
      <body
        className={`${inter.variable} ${belanosima.variable} ${dancingScript.variable} ${mono.variable} font-inter bg-hero`}
      >
        {children}
      </body>
    </html>
  );
}
