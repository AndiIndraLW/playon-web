'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './HighlightsSection.module.css';
import { fetchApi, getMediaUrl } from '@/lib/api';

interface CardItem {
  id: number | string;
  title: string;
  image: string;
  tags: string[];
  link?: string;
}

const fallbackHighlights: CardItem[] = [
  {
    id: 1,
    title: 'Cyberpunk Velocity',
    image: '/assets/dummyimghl/dummyimghl1.jpeg',
    tags: ['E-Sports', '3D Motion', '2026'],
    link: '/works',
  },
  {
    id: 2,
    title: 'Apex Championship',
    image: '/assets/dummyimghl/dummyimghl2.jpg',
    tags: ['Tournament', 'Live Broadcast'],
    link: '/works',
  },
  {
    id: 3,
    title: 'Neon Rivals Arena',
    image: '/assets/dummyimghl/dummyimghl3.jpg',
    tags: ['VFX', 'Brand Identity'],
    link: '/works',
  },
  {
    id: 4,
    title: 'Overdrive League',
    image: '/assets/dummyimghl/dummyimghl4.jpg',
    tags: ['Gaming', 'Interactive'],
    link: '/works',
  },
  {
    id: 5,
    title: 'Phantom Global Series',
    image: '/assets/dummyimghl/dummyimghl5.jpg',
    tags: ['Stage Design', 'Motion'],
    link: '/works',
  },
  {
    id: 6,
    title: 'Vanguard World Finals',
    image: '/assets/dummyimghl/dummyimghl6.jpg',
    tags: ['Cinematic', 'Production'],
    link: '/works',
  },
];

function mapProjectsToCards(items: any[]): CardItem[] {
  return items.map((item, index) => {
    const relationTags = Array.isArray(item.tags)
      ? item.tags
          .map((t: any) => (typeof t === 'string' ? t.trim() : typeof t?.name === 'string' ? t.name.trim() : ''))
          .filter(Boolean)
      : [];

    const legacyTags = Array.isArray(item.tag)
      ? item.tag
          .map((t: unknown) => (typeof t === 'string' ? t.trim() : ''))
          .filter(Boolean)
      : typeof item.tag === 'string' && item.tag.trim().length > 0
      ? [item.tag.trim()]
      : [];

    const tags = relationTags.length > 0 ? relationTags : legacyTags;

    const imagePath = item.featured_image || (Array.isArray(item.gallery) && item.gallery[0]) || null;
    const fallbackImage = fallbackHighlights[index % fallbackHighlights.length]?.image || '/assets/dummyimghl/dummyimghl1.jpeg';

    return {
      id: item.id || index + 1,
      title: item.title,
      image: getMediaUrl(imagePath, fallbackImage),
      tags,
      link: '/works',
    };
  });
}

interface HighlightsSectionProps {
  initialHighlights?: any[];
}

export default function HighlightsSection({ initialHighlights }: HighlightsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [cards, setCards] = useState<CardItem[]>(() => {
    if (initialHighlights && initialHighlights.length > 0) {
      return mapProjectsToCards(initialHighlights);
    }
    return fallbackHighlights;
  });

  useEffect(() => {
    async function loadHighlights() {
      const res = await fetchApi<{ data: any[] }>('/projects/highlights');
      if (res?.data && res.data.length > 0) {
        setCards(mapProjectsToCards(res.data));
      }
    }

    if (!initialHighlights || initialHighlights.length === 0) {
      loadHighlights();
    }
  }, [initialHighlights]);

  const scrollLeft = () => {
    if (trackRef.current) {
      const card = trackRef.current.firstElementChild as HTMLElement | null;
      const scrollAmount = card ? card.offsetWidth + 20 : 380;
      trackRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      const card = trackRef.current.firstElementChild as HTMLElement | null;
      const scrollAmount = card ? card.offsetWidth + 20 : 380;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.section} id="highlights">
      <div className={styles.container}>
        <h2 className={styles.headerTitle}>Highlights</h2>

        <div className={styles.headerControls}>
          <button
            onClick={scrollLeft}
            className={styles.navBtn}
            aria-label="Scroll left"
            title="Previous highlights"
          >
            <svg
              className={styles.navIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            onClick={scrollRight}
            className={styles.navBtn}
            aria-label="Scroll right"
            title="Next highlights"
          >
            <svg
              className={styles.navIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Slideable cards carousel track */}
      <div className={styles.sliderTrack} ref={trackRef}>
        {cards.map((card) => (
          <Link
            key={card.id}
            href={card.link || '/works'}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <img
                src={card.image}
                alt={card.title}
                className={styles.cardImage}
                loading="lazy"
              />
              <div className={styles.imageOverlay} aria-hidden="true" />
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              {card.tags.length > 0 && (
                <div className={styles.tagList}>
                  {card.tags.map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
