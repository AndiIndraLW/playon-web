'use client';

import React, { useState, useEffect } from 'react';
import styles from './WhyPlayOnSection.module.css';
import { fetchApi } from '@/lib/api';

export interface ManifestoItem {
  setup: string;
  punchline: string;
}

export interface WhyPlayOnData {
  title?: string | null;
  why_playon_title?: string | null;
  items?: ManifestoItem[] | null;
  why_playon_items?: ManifestoItem[] | null;
}

interface WhyPlayOnSectionProps {
  initialTitle?: string | null;
  initialItems?: ManifestoItem[] | null;
  initialData?: WhyPlayOnData | null;
}

const DEFAULT_TITLE = 'Kenapa Play-On';

const DEFAULT_ITEMS: ManifestoItem[] = [
  {
    setup: 'EO konvensional berhenti di hari-H.',
    punchline: 'Kami tidak.',
  },
  {
    setup: 'Social media agency generik kerjakan semua jenis brand.',
    punchline: 'Kami cuma satu hal — EVENT— dan mendalaminya habis-habisan.',
  },
  {
    setup: 'Talent agency mem-booking.',
    punchline: 'Kami membangun ekosistem yang jadi aset brand jangka panjang.',
  },
];

function renderPunchline(raw: string) {
  if (/<[a-z][\s\S]*>/i.test(raw)) {
    return <span dangerouslySetInnerHTML={{ __html: raw }} />;
  }

  const parts = raw.split(/(—\s*EVENT\s*—|membangun ekosistem)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        if (lower.includes('event')) {
          return (
            <span key={idx} className={styles.eventStamp}>
              {part}
            </span>
          );
        }
        if (lower === 'membangun ekosistem') {
          return (
            <span key={idx} className={styles.accentPhrase}>
              {part}
            </span>
          );
        }
        return part;
      })}
    </>
  );
}

export default function WhyPlayOnSection({
  initialTitle,
  initialItems,
  initialData,
}: WhyPlayOnSectionProps) {
  const initialT = initialTitle ?? initialData?.title ?? initialData?.why_playon_title ?? null;
  const initialList = initialItems ?? initialData?.items ?? initialData?.why_playon_items ?? null;

  const [title, setTitle] = useState<string>(initialT || DEFAULT_TITLE);
  const [items, setItems] = useState<ManifestoItem[]>(
    Array.isArray(initialList) && initialList.length > 0 ? initialList : DEFAULT_ITEMS
  );

  useEffect(() => {
    if (initialT) setTitle(initialT);
    if (Array.isArray(initialList) && initialList.length > 0) setItems(initialList);
  }, [initialT, initialList]);

  useEffect(() => {
    async function loadWhyPlayOn() {
      const res = await fetchApi<{ data: WhyPlayOnData }>('/why-play-on');
      const data = res?.data;
      if (data) {
        const remoteTitle = data.title || data.why_playon_title;
        const remoteItems = data.items || data.why_playon_items;

        if (remoteTitle) setTitle(remoteTitle);
        if (Array.isArray(remoteItems) && remoteItems.length > 0) {
          setItems(remoteItems);
        }
      }
    }

    if (!initialList || initialList.length === 0) {
      loadWhyPlayOn();
    }
  }, [initialList]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY - rect.top < rect.bottom - e.clientY;
    e.currentTarget.dataset.dir = fromTop ? 'top' : 'bottom';
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const toTop = e.clientY - rect.top < rect.bottom - e.clientY;
    e.currentTarget.dataset.dir = toTop ? 'top' : 'bottom';
  };

  return (
    <section
      id="kenapa-play-on"
      className={styles.section}
      aria-labelledby="kenapa-play-on-title"
    >
      {/* Editorial Section Header */}
      <div className={styles.headerContainer}>
        <h2 id="kenapa-play-on-title" className={styles.headerTitle}>
          {title}
        </h2>
      </div>

      {/* Full-Bleed Kinetic Manifesto Rows */}
      <div className={styles.manifestoList}>
        {items.map((item, index) => {
          const rowColorClass = index % 2 === 0 ? styles.rowGreen : styles.rowGold;
          return (
            <article
              key={index}
              tabIndex={0}
              className={`${styles.manifestoRow} ${rowColorClass}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className={styles.rowInner}>
                <p className={styles.setupText}>
                  <span className={styles.strikeLine}>
                    {item.setup}
                  </span>
                </p>

                <div className={styles.arrowCol} aria-hidden="true">
                  <svg
                    className={styles.arrowSvg}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>

                <div className={styles.punchlineCol}>
                  <p className={styles.punchlineDisplay}>
                    {renderPunchline(item.punchline)}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
