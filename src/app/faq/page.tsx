import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import FaqClient from './FaqClient';
import CtaSection from '@/components/CtaSection';

export const metadata: Metadata = {
  title: 'FAQ | PlayOn Project — Frequently Asked Questions',
  description:
    'Temukan jawaban lengkap seputar PLAY-ON PROJECT: model agensi, ekosistem event, jangkauan layanan, skema harga, dan proses kerja sama kami.',
  openGraph: {
    title: 'FAQ | PlayOn Project',
    description:
      'Semua tentang ekosistem PLAY-ON PROJECT: brand agency, EO, talent, creative hub, dan cara kami bekerja.',
    type: 'website',
  },
};

// JSON-LD structured data for Google FAQ search enhancement
const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa itu PLAY-ON PROJECT?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Event-focused brand agency yang menggabungkan social media management, event organizer, talent & community management, dan creative hub dalam satu ekosistem. Kami bukan EO yang berhenti kerja begitu panggung mati lampu.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa bedanya PLAY-ON dengan EO pada umumnya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'EO konvensional fokus di hari-H: logistik, venue, teknis. Kami mengerjakan itu juga, namun setiap keputusan on-ground jalan bareng strategi brand: bagaimana narasinya hidup sebelum event, dan bagaimana dampaknya masih terasa bulan setelahnya.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa bedanya PLAY-ON dengan social media agency biasa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kami tidak mengerjakan semua jenis brand. Kami khusus mengelola sosial media dalam konteks event — pre-hype, real-time coverage, sampai recap yang bikin campaignnya panjang umur. Fokus sempit ini yang bikin strategi kami lebih tajam.',
      },
    },
    {
      '@type': 'Question',
      name: 'Layanan apa saja yang PLAY-ON tawarkan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Empat: PLAY-ON DIGITAL (social media event), PLAY-ON GROUND (EO & show management), PLAY-ON PEOPLE (community & talent), PLAY-ON CREATIVE (creative hub). Bisa diambil satu-satu atau sebagai ekosistem penuh.',
      },
    },
    {
      '@type': 'Question',
      name: 'Klien seperti apa yang paling cocok kerja sama dengan PLAY-ON?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Brand dan instansi yang menganggap event sebagai medium strategi bukan cuma checklist tahunan. Kalau kamu butuh partner yang ikut mikir, bukan sekadar eksekutor brief, kita cocok.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana proses kerja sama dari awal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'First Contact (respons maksimal 24 jam) → Discovery (deep-dive brief session, bukan form isian) → Strategy Presentation (Battle Plan, bukan proposal generik) → Execution (update proaktif, dokumentasi real-time) → Delivery & Recap (data yang bercerita, bukan kesan) → After the Game (check-in lanjutan sebagai partner).',
      },
    },
    {
      '@type': 'Question',
      name: 'Berapa lama biasanya satu project berjalan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tergantung skala seberapa besar event dan capaian apa yang hendak dieksekusi. Jangka pendek bisa 2-3 bulan berjalan, jangka menengah estimasi 5-6 bulan, sedangkan jangka panjang 12 bulan ++.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah PLAY-ON punya paket harga tetap?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tiga starting point: First Move (untuk mencoba kolaborasi pertama), Full Play (all-in satu project penuh), PLAY-ON Partnership (retainer jangka panjang). Detail scope & investasi disesuaikan lewat sesi discovery bukan rate card generik yang sama untuk semua orang.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah ada project yang PLAY-ON tolak?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ya. Kami tidak ambil project yang tidak menjadikan event sebagai medium utama strategi, yang tidak memberi ruang untuk proses strategis, yang budgetnya tidak realistis untuk scope yang diminta, atau yang kliennya tidak percaya pada proses kreatif. Kami sebut ini selektif, sebab ini adalah cara kami menjaga standar bukan gimmick.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah PLAY-ON hanya melayani Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tidak, kami menangani event sampai ke pelosok Indonesia, namun kami mesti jujur bahwa ekosistem dan infrastruktur juga membutuhkan waktu untuk dibangun. Sehingga pada beberapa wilayah tidak semua ekosistem dan layanan kami dapat dijalankan secara optimal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah PLAY-ON menangani talent & KOL di luar konteks event?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PLAY-ON PEOPLE menangani community building, talent scouting & management, koordinasi KOL/influencer, dan brand ambassador program, biasanya terintegrasi dengan strategi brand yang lebih besar, bukan booking lepas satu kali.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara mulai kerja sama dengan PLAY-ON?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kamu bisa klik tombol WA yang tersedia untuk respon kilat dan bisa juga isi form kontak dengan cerita atau mengirimkan brief maupun kebutuhan projectmu melalui alamat surel hello@playonproject.id. Kami balas dalam 24 jam dengan pertanyaan tajam, bukan rate card generik.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah semua project dieksekusi oleh tim PLAY-ON sendiri?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Strategi, brand narrative, dan digital selalu ditangani tim inti kami. Untuk eksekusi produksi/on-ground skala besar, kami didukung jaringan partner terkurasi dengan standar yang sama tapi kamu tetap berurusan dengan satu partner: PLAY-ON.',
      },
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      {/* Schema.org FAQPage structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      <main className={styles.page}>
        {/* Subtle decorative background glow */}
        <div className={styles.glowSpot} aria-hidden="true" />

        {/* Hero / Header Section */}
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <h1 className={styles.headline}>
              Frequently Asked <span className={styles.accentText}>Questions</span>
            </h1>

            <p className={styles.heroSubtext}>
              Transparansi, cara berpikir, dan standar kerja kami. Segala hal yang perlu kamu
              ketahui tentang bagaimana kami mengelola event dan strategi brand.
            </p>
          </div>
        </header>

        {/* FAQ Content & Interactivity */}
        <div className={styles.contentContainer}>
          <FaqClient />
        </div>

        {/* CTA Section matching Homepage */}
        <CtaSection
          eyebrow=""
          title="Let's Play."
          emailAddress="hello@playonproject.id"
        />
      </main>
    </>
  );
}

