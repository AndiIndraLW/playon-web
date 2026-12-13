'use client';

import React, { useRef, useState, useEffect } from 'react';
import styles from './ShowcaseSlider.module.css';

interface ShowcaseSliderProps {
  gallery: string[];
  title?: string;
}

export default function ShowcaseSlider({ gallery, title = 'Production Showcase' }: ShowcaseSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(gallery.length > 1);

  const updateScrollButtons = () => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollPrev(scrollLeft > 2);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 2);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollButtons();
    track.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons, { passive: true });
    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [gallery]);

  const scrollPrev = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: -400, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: 400, behavior: 'smooth' });
  };

  if (!gallery || gallery.length === 0) return null;

  return (
    <div className={styles.container} id="gallery-showcase">
      <div className={styles.headerRow}>
        <h2 className={styles.title}>{title}</h2>

        {gallery.length > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            <button
              type="button"
              className={styles.arrowBtn}
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className={styles.trackWrapper}>
        <div ref={trackRef} className={styles.track}>
          {gallery.map((imgUrl, i) => (
            <div key={`${imgUrl}-${i}`} className={styles.slideItem}>
              <img
                src={imgUrl}
                alt={`${title} image ${i + 1}`}
                className={styles.slideImg}
                onLoad={updateScrollButtons}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
