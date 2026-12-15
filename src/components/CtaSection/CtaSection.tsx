import React from 'react';
import styles from './CtaSection.module.css';

interface CtaSectionProps {
  eyebrow?: string;
  title?: React.ReactNode;
  whatsappUrl?: string;
  whatsappNumber?: string;
  emailAddress?: string;
  whatsappButtonText?: string;
}

export default function CtaSection({
  eyebrow = 'Punya event yang deserve lebih dari sekadar "selesai"?',
  title = (
  <>
    Work All In.
    <br />
    Play to Win.
  </>
),
  whatsappUrl,
  whatsappNumber = '6281234567890',
  emailAddress = 'hello@playon.agency',
  whatsappButtonText = 'Konsultasi Gratis',
}: CtaSectionProps) {
  const finalWhatsappUrl =
    whatsappUrl ||
    `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
      'Halo PlayOn! Saya punya event dan ingin berdiskusi lebih lanjut.'
    )}`;

  const emailSubject = encodeURIComponent('Kirim Brief Event — PlayOn');
  const emailBody = encodeURIComponent(
    `Halo PlayOn Team,\n\nSaya ingin berdiskusi dan mengirimkan brief event kami:\n\n• Nama Event / Brand:\n• Estimasi Tanggal:\n• Lokasi / Format:\n• Scope Kebutuhan:\n\nTerima kasih!`
  );
  const finalEmailUrl = `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <section className={styles.ctaSection} aria-label="Contact call to action">
      <div className={styles.container}>
        <div className={styles.ctaInner}>
          {eyebrow && <p className={styles.ctaEyebrow}>{eyebrow}</p>}
          <h2 className={styles.ctaTitle}>{title}</h2>

          <div className={styles.ctaButtonGroup}>
            <a
              href={finalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtn}
              id="cta-whatsapp-btn"
            >
              <span>{whatsappButtonText}</span>
              <svg
                className={styles.ctaBtnIcon}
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
            </a>

            <a
              href={finalEmailUrl}
              className={styles.ctaBtnSecondary}
              id="cta-email-btn"
            >
              <span>Kirim Brief ke Email</span>
              <svg
                className={styles.ctaBtnIcon}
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
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
