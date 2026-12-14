import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';
import CompanyLogos from '@/components/CompanyLogos';
import ScrollRevealText from '@/components/ScrollRevealText';
import ProblemFrameSection from '@/components/ProblemFrameSection';
import HighlightsSection from '@/components/HighlightsSection';
import RecentProjectsSection from '@/components/RecentProjectsSection';
import BrandGifSection from '@/components/BrandGifSection';
import ServicesSection from '@/components/ServicesSection';
import WhyPlayOnSection from '@/components/WhyPlayOnSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ArticlesSection from '@/components/ArticlesSection';
import CtaSection from '@/components/CtaSection';
import { fetchApi, getMediaUrl } from '@/lib/api';

export const metadata: Metadata = {
  description:
    'Events end. We play on. Social media, event organizer, talent & creative dalam satu ekosistem. We Work Like We Play.',
  openGraph: {
    description:
      'Events end. We play on. Social media, event organizer, talent & creative dalam satu ekosistem. We Work Like We Play.',
  },
};

interface HomepageSettingsData {
  hero_bg_video?: string | null;
  hero_title?: string | null;
  hero_subtitle?: string | null;
  company_logos?: string[] | null;
  section_1_text?: string | null;
  section_1_button_text?: string | null;
  section_1_button_link?: string | null;
  highlights?: any[] | null;
  problem_frame_title?: string | null;
  problem_frame_text_1?: string | null;
  problem_frame_text_2?: string | null;
  why_playon_title?: string | null;
  why_playon_items?: any[] | null;
}

export default async function Home() {
  const settingsRes = await fetchApi<{ data: HomepageSettingsData | null; highlights?: any[] }>('/homepage-settings');
  const settings = settingsRes?.data;
  const highlights = settings?.highlights || settingsRes?.highlights;

  const heroVideo = getMediaUrl(settings?.hero_bg_video, '/assets/dummyvideo2.mp4');
  const heroTitle = settings?.hero_title || 'Play On, Lorem ipsum dolor sit amet lorem ipsum dolor sit amet';
  const heroSubtitle = settings?.hero_subtitle;
  const section1Text = settings?.section_1_text || 'PLAYON ADALAH LOREM IPSUM DOLOR SIT AMET LOREM IPSUM DOLOR SIT AMET PLAYON ADALAH LOREM IPSUM DOLOR SIT AMET LOREM IPSUM DOLOR SIT AMET';
  const section1BtnText = settings?.section_1_button_text || 'contact us';
  const section1BtnLink = settings?.section_1_button_link || '/contact';

  const problemFrameTitle = settings?.problem_frame_title;
  const problemFrameText1 = settings?.problem_frame_text_1;
  const problemFrameText2 = settings?.problem_frame_text_2;

  const whyPlayOnTitle = settings?.why_playon_title;
  const whyPlayOnItems = settings?.why_playon_items;

  return (
    <>
      {/* ─── Hero Section ─── */}
      <main className={styles.heroSection}>
        <video
          className={styles.heroBg}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* subtle dark vignette so headline text stays readable */}
        <div className={styles.heroOverlay} aria-hidden="true" />

        {/* Hero content */}
        <div className={styles.heroContent}>
          {/* Hero headline + CTA button */}
          <div className={styles.heroMain}>
            <div className={styles.heroTextGroup}>
              <h1 className={styles.heroHeadline}>
                {heroTitle}
              </h1>
              {heroSubtitle && (
                <p className={styles.heroSubtitle}>
                  {heroSubtitle}
                </p>
              )}
            </div>
            <div className={styles.heroButtonGroup}>
              <Link href="/contact" className={styles.heroCtaBtn}>
                <span>Let's Play</span>
                <svg
                  className={`${styles.heroCtaIcon} ${styles.heroCtaIconRight}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <a href="#section-1" className={styles.heroCtaBtn}>
                <span>Lihat Cara Kerja Kami</span>
                <svg
                  className={`${styles.heroCtaIcon} ${styles.heroCtaIconDown}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </a>
            </div>
          </div>
         

          {/* Company showcase at bottom of hero */}
          <CompanyLogos
            label="Trusted by industry leaders worldwide"
            companyLogos={settings?.company_logos}
          />
        </div>
      </main>

      {/* ─── Section 1 (Full 1-screen height) ─── */}
      <section id="section-1" className={styles.sectionOne}>
        <div className={styles.sectionOneGlow} aria-hidden="true" />
        <div className={styles.sectionOneContainer}>
          <ScrollRevealText
            text={section1Text}
            className={styles.sectionOneTitle}
          />
          <Link href={section1BtnLink} className={styles.sectionOneCta}>
            <span>{section1BtnText}</span>
            <svg
              className={styles.sectionOneCtaIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ─── Problem Frame Section ─── */}
      <ProblemFrameSection
        initialTitle={problemFrameTitle ?? undefined}
        initialText1={problemFrameText1 ?? undefined}
        initialText2={problemFrameText2 ?? undefined}
      />

      {/* ─── Section 2 (Highlights) ─── */}
      <HighlightsSection initialHighlights={highlights ?? undefined} />

      {/* ─── Section 3 (Recent Project) ─── */}
      <RecentProjectsSection />

      {/* ─── Brand GIF Showcase Section ─── */}
      <BrandGifSection />

      {/* ─── Our Services Section (Creative non-card layout) ─── */}
      <ServicesSection />

      {/* ─── Kenapa Play-On Section (Manifesto Contrast Deck) ─── */}
      <WhyPlayOnSection
        initialTitle={whyPlayOnTitle ?? undefined}
        initialItems={whyPlayOnItems ?? undefined}
      />

      {/* ─── Section 4 (Testimonials) ─── */}
      <TestimonialsSection />

      {/* ─── Section 5 (Articles) ─── */}
      <ArticlesSection />

      {/* ─── Section 6 (Creative CTA) ─── */}
      <CtaSection eyebrow="" />
    </>
  );
}
