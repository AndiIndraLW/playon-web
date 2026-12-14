'use client';

import React, { useState } from 'react';
import styles from './page.module.css';

interface DirectChannelsProps {
  whatsappUrl: string;
}

export default function DirectChannels({ whatsappUrl }: DirectChannelsProps) {
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);
  const [copyAnnouncement, setCopyAnnouncement] = useState('');

  const handleCopy = async (key: 'phone' | 'email', text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setCopyAnnouncement(`${label} disalin ke clipboard.`);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopyAnnouncement(`Gagal menyalin ${label}.`);
    }
  };

  return (
    <section
      className={styles.channelsSection}
      aria-label="Direct Channels"
    >
      <div aria-live="polite" className={styles.visuallyHidden}>
        {copyAnnouncement}
      </div>

      <div className={styles.channelsSplit}>
        {/* Left Column: Editorial Lead Statement */}
        <div className={styles.channelsLeadCol}>
          <p className={styles.channelsLeadText}>
            Punya event yang deserve lebih dari sekadar &ldquo;selesai&rdquo;? Hubungi kami lewat
            kanal langsung di bawah atau rancang brief singkatmu—tim kami membalas maksimal dalam
            24 jam.
          </p>
        </div>

        {/* Right Column: Clean 3-Channel Stack */}
        <div className={styles.channelsRightCol}>
          {/* WhatsApp PlayOn */}
          <div className={styles.channelItem}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelMainLink}
              id="contact-whatsapp-link"
            >
              <span className={styles.channelTitleRow}>
                <span className={styles.channelTitle}>WhatsApp PlayOn</span>
                <svg
                  className={styles.channelArrow}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
              <span className={styles.channelSub}>+62 812-3456-7890</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopy('phone', '+6281234567890', 'Nomor WhatsApp')}
              className={`${styles.copyBtn} ${
                copiedKey === 'phone' ? styles.copyBtnCopied : ''
              }`}
              aria-label="Salin nomor WhatsApp PlayOn"
            >
              {copiedKey === 'phone' ? '✓ Tersalin' : 'Salin'}
            </button>
          </div>

          {/* Email */}
          <div className={styles.channelItem}>
            <a
              href="mailto:hello@playonproject.id"
              className={styles.channelMainLink}
              id="contact-email-link"
            >
              <span className={styles.channelTitleRow}>
                <span className={styles.channelTitle}>hello@playonproject.id</span>
                <svg
                  className={styles.channelArrow}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
              <span className={styles.channelSub}>Alternatif: hello@playon.agency</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopy('email', 'hello@playonproject.id', 'Alamat email')}
              className={`${styles.copyBtn} ${
                copiedKey === 'email' ? styles.copyBtnCopied : ''
              }`}
              aria-label="Salin alamat email hello@playonproject.id"
            >
              {copiedKey === 'email' ? '✓ Tersalin' : 'Salin'}
            </button>
          </div>

          {/* Basecamp */}
          <div className={styles.channelItemStatic}>
            <span className={styles.channelTitleStatic}>Surabaya, Indonesia</span>
            <span className={styles.channelSub}>
              Melayani event &amp; aktivasi brand di berbagai kota di Indonesia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
