import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import DirectChannels from './DirectChannels';
import ContactForm, { type ServiceOption } from './ContactForm';
import { fetchApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Contact Us | PlayOn — Start Your Event & Brand Brief',
  description:
    'Hubungi tim PLAY-ON PROJECT untuk konsultasi event, social media management, talent & community, dan creative hub. Respons maksimal 24 jam.',
  openGraph: {
    title: 'Contact Us | PlayOn Project',
    description:
      'Punya event yang deserve lebih dari sekadar selesai? Kirim brief atau konsultasi gratis bersama tim PLAY-ON.',
    type: 'website',
  },
};

const CORE_SERVICES: ServiceOption[] = [
  { slug: 'play-on-digital', label: 'PLAY-ON DIGITAL (Social Media)' },
  { slug: 'play-on-ground', label: 'PLAY-ON GROUND (EO & Show)' },
  { slug: 'play-on-people', label: 'PLAY-ON PEOPLE (Community & Talent)' },
  { slug: 'play-on-creative', label: 'PLAY-ON CREATIVE (Creative Hub)' },
];

const FALLBACK_EXTRA_SERVICES: ServiceOption[] = [
  { slug: 'e-sports-arena-broadcast', label: 'E-Sports & Arena Broadcast' },
  { slug: 'brand-experiences-motion', label: 'Brand Experiences & Motion' },
  { slug: '3d-stage-vfx-animation', label: '3D Stage & VFX Animation' },
  { slug: 'interactive-web-audio', label: 'Interactive Web & Audio' },
  { slug: 'global-tournament-branding', label: 'Global Tournament Branding' },
];

const contactStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Us — PlayOn Project',
  description:
    'Hubungi PLAY-ON PROJECT untuk diskusi strategi event, social media management, talent & community, dan creative hub.',
  mainEntity: {
    '@type': 'Organization',
    name: 'PlayOn Agency',
    email: 'hello@playonproject.id',
    telephone: '+62-812-3456-7890',
    areaServed: 'Indonesia',
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = await searchParams;
  const rawService = resolvedParams?.service;
  const initialServiceSlug = Array.isArray(rawService) ? rawService[0] : rawService;

  let serviceOptions: ServiceOption[] = [...CORE_SERVICES];

  try {
    const res = await fetchApi<{ data: Array<{ slug?: string; title?: string }> }>('/services');
    if (res?.data && res.data.length > 0) {
      const apiOptions: ServiceOption[] = res.data
        .filter((item) => item.slug && item.title)
        .map((item) => ({
          slug: item.slug as string,
          label: item.title as string,
        }));

      if (apiOptions.length > 0) {
        serviceOptions = apiOptions;
      }
    }
  } catch {
    // Keep core PlayOn services on API failure
  }

  // Ensure a linked ?service=<slug> from /services/[slug] is always selectable
  if (
    initialServiceSlug &&
    !serviceOptions.some((s) => s.slug.toLowerCase() === initialServiceSlug.toLowerCase())
  ) {
    const fallbackMatch = FALLBACK_EXTRA_SERVICES.find(
      (s) => s.slug.toLowerCase() === initialServiceSlug.toLowerCase()
    );
    if (fallbackMatch) {
      serviceOptions = [fallbackMatch, ...serviceOptions];
    } else {
      const formattedLabel = initialServiceSlug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      serviceOptions = [{ slug: initialServiceSlug, label: formattedLabel }, ...serviceOptions];
    }
  }

  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
    'Halo PlayOn! Saya punya event dan ingin berdiskusi lebih lanjut.'
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactStructuredData) }}
      />

      <main className={styles.page}>
        {/* Editorial Hero Header */}
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroTop}>
              <div className={styles.heroHeadingRow}>
                <h1 className={styles.headline}>
                  Start the <span className={styles.accentText}>Conversation.</span>
                </h1>
              </div>
            </div>
          </div>
        </header>

        {/* Stacked Full-Width Sections */}
        <div className={styles.sectionsContainer}>
          {/* SECTION 1: DIRECT CHANNELS */}
          <DirectChannels whatsappUrl={whatsappUrl} />

          {/* SECTION 2: PROJECT BRIEF FORM STUDIO */}
          <section
            id="project-brief"
            className={styles.formSection}
            aria-labelledby="brief-section-heading"
          >
            <div className={styles.sectionHeader}>
              <div className={styles.sectionHeaderLeft}>
                <h2 id="brief-section-heading" className={styles.sectionTitle}>
                  Rancang Brief Event Kamu
                </h2>
              </div>
            </div>

            <ContactForm
              serviceOptions={serviceOptions}
              initialServiceSlug={initialServiceSlug}
            />
          </section>
        </div>
      </main>
    </>
  );
}
