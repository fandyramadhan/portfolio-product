import "./globals.css";
import { Inter, Belanosima, Dancing_Script } from "next/font/google";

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

export const metadata = {
  title: "Creative Design Portfolio",
  description:
    "Designing digital experiences — modern interfaces, immersive visuals, and intelligent digital products.",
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
        className={`${inter.variable} ${belanosima.variable} ${dancingScript.variable} font-inter bg-hero`}
      >
        {children}
      </body>
    </html>
  );
}
