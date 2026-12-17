import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader/IntroLoader";
import { introGuardScript } from "@/components/IntroLoader/introGuard";
import { PageTransition } from "@/components/PageTransition";

/**
 * MuseoModerno — heading / display font (variable, weights 100–900)
 */
const museoModerno = localFont({
  src: [
    {
      path: "../fonts/MuseoModerno/MuseoModerno-VariableFont_wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../fonts/MuseoModerno/MuseoModerno-Italic-VariableFont_wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-museomoderno",
  display: "swap",
});

/**
 * Helvetica — body / UI font (light, regular, oblique, bold, bold oblique)
 */
const helvetica = localFont({
  src: [
    {
      path: "../fonts/helvetica-255/helvetica-light-587ebe5a59211.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-255/Helvetica.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-255/Helvetica-Oblique.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/helvetica-255/Helvetica-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-255/Helvetica-BoldOblique.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-helvetica",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlayOn",
  description:
    "Events end. We play on. Social media, event organizer, talent & creative dalam satu ekosistem. We Work Like We Play.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${museoModerno.variable} ${helvetica.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuardScript }} />
      </head>
      <body>
        <IntroLoader />
        <PageTransition>
          <Header />
          {children}
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
