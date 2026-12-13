import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";

/**
 * Lexend — site-wide font (variable, weights 100–900)
 */
const lexend = localFont({
  src: "../fonts/Lexend/Lexend-VariableFont_wght.ttf",
  variable: "--font-lexend",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlayOn",
  description:
    "Events end. We play on. Social media, event organizer, talent & creative dalam satu ekosistem. We Work Like We Play.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lexend.variable}`}>
      <body>
        <PageTransition>
          <Header />
          {children}
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
