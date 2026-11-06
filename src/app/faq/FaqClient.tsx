'use client';

import React, { useState } from 'react';
import styles from './page.module.css';

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  steps?: { title: string; desc: string }[];
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    question: 'Apa itu PLAY-ON PROJECT?',
    answer:
      'Event-focused brand agency yang menggabungkan social media management, event organizer, talent & community management, dan creative hub dalam satu ekosistem. Kami bukan EO yang berhenti kerja begitu panggung mati lampu.',
  },
  {
    id: 2,
    question: 'Apa bedanya PLAY-ON dengan EO pada umumnya?',
    answer:
      'EO konvensional fokus di hari-H: logistik, venue, teknis. Kami mengerjakan itu juga, namun setiap keputusan on-ground jalan bareng strategi brand: bagaimana narasinya hidup sebelum event, dan bagaimana dampaknya masih terasa bulan setelahnya.',
  },
  {
    id: 3,
    question: 'Apa bedanya PLAY-ON dengan social media agency biasa?',
    answer:
      'Kami tidak mengerjakan semua jenis brand. Kami khusus mengelola sosial media dalam konteks event — pre-hype, real-time coverage, sampai recap yang bikin campaignnya panjang umur. Fokus sempit ini yang bikin strategi kami lebih tajam.',
  },
  {
    id: 4,
    question: 'Layanan apa saja yang PLAY-ON tawarkan?',
    answer:
      'Empat: PLAY-ON DIGITAL (social media event), PLAY-ON GROUND (EO & show management), PLAY-ON PEOPLE (community & talent), PLAY-ON CREATIVE (creative hub). Bisa diambil satu-satu atau sebagai ekosistem penuh.',
  },
  {
    id: 5,
    question: 'Klien seperti apa yang paling cocok kerja sama dengan PLAY-ON?',
    answer:
      'Brand dan instansi yang menganggap event sebagai medium strategi bukan cuma checklist tahunan. Kalau kamu butuh partner yang ikut mikir, bukan sekadar eksekutor brief, kita cocok.',
  },
  {
    id: 6,
    question: 'Bagaimana proses kerja sama dari awal?',
    answer:
      'First Contact (respons maksimal 24 jam) → Discovery (deep-dive brief session, bukan form isian) → Strategy Presentation (Battle Plan, bukan proposal generik) → Execution (update proaktif, dokumentasi real-time) → Delivery & Recap (data yang bercerita, bukan kesan) → After the Game (check-in lanjutan sebagai partner).',
    steps: [
      { title: 'First Contact', desc: 'Respons maksimal 24 jam' },
      { title: 'Discovery', desc: 'Deep-dive brief session, bukan form isian' },
      { title: 'Strategy Presentation', desc: 'Battle Plan, bukan proposal generik' },
      { title: 'Execution', desc: 'Update proaktif, dokumentasi real-time' },
      { title: 'Delivery & Recap', desc: 'Data yang bercerita, bukan kesan' },
      { title: 'After the Game', desc: 'Check-in lanjutan sebagai partner' },
    ],
  },
  {
    id: 7,
    question: 'Berapa lama biasanya satu project berjalan?',
    answer:
      'Tergantung skala seberapa besar event dan capaian apa yang hendak dieksekusi.\nJangka pendek bisa 2-3 bulan berjalan, jangka menengah estimasi 5-6 bulan, sedangkan jangka panjang 12 bulan ++.',
  },
  {
    id: 8,
    question: 'Apakah PLAY-ON punya paket harga tetap?',
    answer:
      'Tiga starting point: First Move (untuk mencoba kolaborasi pertama), Full Play (all-in satu project penuh), PLAY-ON Partnership (retainer jangka panjang). Detail scope & investasi disesuaikan lewat sesi discovery bukan rate card generik yang sama untuk semua orang.',
  },
  {
    id: 9,
    question: 'Apakah ada project yang PLAY-ON tolak?',
    answer:
      'Ya. Kami tidak ambil project yang tidak menjadikan event sebagai medium utama strategi, yang tidak memberi ruang untuk proses strategis, yang budgetnya tidak realistis untuk scope yang diminta, atau yang kliennya tidak percaya pada proses kreatif. Kami sebut ini selektif, sebab ini adalah cara kami menjaga standar bukan gimmick.',
  },
  {
    id: 10,
    question: 'Apakah PLAY-ON hanya melayani Surabaya?',
    answer:
      'Tidak, kami menangani event sampai ke pelosok Indonesia, namun kami mesti jujur bahwa ekosistem dan infrastruktur juga membutuhkan waktu untuk dibangun. Sehingga pada beberapa wilayah tidak semua ekosistem dan layanan kami dapat dijalankan secara optimal.',
  },
  {
    id: 11,
    question: 'Apakah PLAY-ON menangani talent & KOL di luar konteks event?',
    answer:
      'PLAY-ON PEOPLE menangani community building, talent scouting & management, koordinasi KOL/influencer, dan brand ambassador program, biasanya terintegrasi dengan strategi brand yang lebih besar, bukan booking lepas satu kali.',
  },
  {
    id: 12,
    question: 'Bagaimana cara mulai kerja sama dengan PLAY-ON?',
    answer:
      'Kamu bisa klik tombol WA yang tersedia untuk respon kilat dan bisa juga isi form kontak dengan cerita atau mengirimkan brief maupun kebutuhan projectmu melalui alamat surel hello@playonproject.id. Kami balas dalam 24 jam dengan pertanyaan tajam, bukan rate card generik.',
  },
  {
    id: 13,
    question: 'Apakah semua project dieksekusi oleh tim PLAY-ON sendiri?',
    answer:
      'Strategi, brand narrative, dan digital selalu ditangani tim inti kami. Untuk eksekusi produksi/on-ground skala besar, kami didukung jaringan partner terkurasi dengan standar yang sama tapi kamu tetap berurusan dengan satu partner: PLAY-ON.',
  },
];

export default function FaqClient() {
  const [openIds, setOpenIds] = useState<Set<number>>(new Set([1, 2]));

  const toggleItem = (id: number) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenIds(new Set(FAQ_DATA.map((item) => item.id)));
  };

  const collapseAll = () => {
    setOpenIds(new Set());
  };

  const allExpanded =
    FAQ_DATA.length > 0 &&
    FAQ_DATA.every((item) => openIds.has(item.id));

  const waUrl =
    'https://wa.me/6281234567890?text=' +
    encodeURIComponent('Halo PLAY-ON! Saya ingin berdiskusi mengenai brief/kebutuhan project kami.');

  return (
    <div className={styles.faqWrapper}>
      {/* Simple Editorial Action Bar */}
      <div className={styles.actionBar}>
        <span className={styles.totalCount}>13 Pertanyaan & Jawaban</span>
        <button
          type="button"
          className={styles.expandCollapseBtn}
          onClick={allExpanded ? collapseAll : expandAll}
        >
          {allExpanded ? 'Tutup Semua' : 'Buka Semua'}
        </button>
      </div>

      {/* FAQ Editorial Row List (Non-card design) */}
      <div className={styles.faqList} role="region" aria-label="Daftar Pertanyaan FAQ">
        {FAQ_DATA.map((item) => {
          const isOpen = openIds.has(item.id);
          const numStr = String(item.id).padStart(2, '0');

          return (
            <article
              key={item.id}
              className={`${styles.faqItem} ${isOpen ? styles.itemOpen : ''}`}
            >
              <button
                type="button"
                className={styles.faqQuestionBtn}
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                id={`faq-question-${item.id}`}
              >
                <span className={styles.questionLeft}>
                  <span className={styles.itemNumber}>{numStr}</span>
                  <span className={styles.questionText}>{item.question}</span>
                </span>

                <span className={styles.toggleIcon} aria-hidden="true">
                  <svg
                    className={`${styles.iconSvg} ${isOpen ? styles.iconRotated : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </button>

              <div
                id={`faq-answer-${item.id}`}
                role="region"
                aria-labelledby={`faq-question-${item.id}`}
                className={`${styles.faqAnswerWrapper} ${isOpen ? styles.answerOpen : ''}`}
              >
                <div className={styles.faqAnswerContent}>
                  {item.steps ? (
                    <div>
                      <p className={styles.answerLead}>{item.answer}</p>
                      <div className={styles.processSteps}>
                        {item.steps.map((st, sIdx) => (
                          <div key={st.title} className={styles.processStepRow}>
                            <div className={styles.processStepHeader}>
                              <span className={styles.processStepNum}>0{sIdx + 1}</span>
                              <span className={styles.processStepTitle}>{st.title}</span>
                            </div>
                            <p className={styles.processStepDesc}>{st.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : item.id === 12 ? (
                    <div>
                      <p className={styles.answerText}>
                        Kamu bisa klik tombol WA yang tersedia untuk respon kilat dan bisa
                        juga isi form kontak dengan cerita atau mengirimkan brief maupun
                        kebutuhan projectmu melalui alamat surel{' '}
                        <a
                          href="mailto:hello@playonproject.id"
                          className={styles.inlineEmailLink}
                        >
                          hello@playonproject.id
                        </a>
                        . Kami balas dalam 24 jam dengan pertanyaan tajam, bukan rate card
                        generik.
                      </p>
                      <div className={styles.ctaActionRow}>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.textActionLink}
                        >
                          <span>Chat WhatsApp Respon Kilat</span>
                          <svg
                            className={styles.btnIcon}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                        <a
                          href="mailto:hello@playonproject.id?subject=Brief%20Project%20PLAY-ON"
                          className={styles.textActionLinkSecondary}
                        >
                          <span>Kirim Brief ke hello@playonproject.id</span>
                          <svg
                            className={styles.btnIcon}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.answerText}>
                      {item.answer.split('\n').map((paragraph, pIdx) => (
                        <p key={pIdx} className={pIdx > 0 ? styles.answerParagraph : ''}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
