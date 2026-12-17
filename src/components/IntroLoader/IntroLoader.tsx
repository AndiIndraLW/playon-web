'use client';

import { useEffect, useState } from 'react';
import styles from './IntroLoader.module.css';

import { STORAGE_KEY } from './introGuard';
const EXIT_AT = 2600; // ms – start curtain split
const DONE_AT = 3450; // ms – unmount

// Cached per page load so React StrictMode's dev double-mount doesn't treat
// its own sessionStorage write as a returning visit and cut the animation short.
let introDecided = false;
let shouldShowIntro = false;

/**
 * First-visit loading screen. Plays once per browser session on a hard load;
 * in-app navigation never remounts it, and returning loads skip it entirely.
 */
export default function IntroLoader() {
  const [mounted, setMounted] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!introDecided) {
      introDecided = true;
      try {
        shouldShowIntro = !sessionStorage.getItem(STORAGE_KEY);
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        shouldShowIntro = true;
      }
    }
    if (!shouldShowIntro) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(false);
      return;
    }

    document.documentElement.style.overflow = 'hidden';

    const t1 = setTimeout(() => setExiting(true), EXIT_AT);
    const t2 = setTimeout(() => {
      shouldShowIntro = false;
      setMounted(false);
      document.documentElement.style.overflow = '';
    }, DONE_AT);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="intro-loader"
      className={`${styles.root} ${exiting ? styles.exiting : ''}`}
      role="status"
      aria-label="Loading PlayOn"
    >
      <div className={`${styles.curtain} ${styles.curtainTop}`} />
      <div className={`${styles.curtain} ${styles.curtainBottom}`} />

      <div className={styles.stage}>
        <div className={styles.logoWrap}>
          {/* Dim ghost outline, then the lit logo wipes in over it */}
          <div className={`${styles.mask} ${styles.ghost}`} />
          <div className={`${styles.mask} ${styles.lit}`}>
            <span className={styles.sheen} />
          </div>
          <div className={`${styles.mask} ${styles.echoRed}`} />
          <div className={`${styles.mask} ${styles.echoMint}`} />
        </div>
      </div>
    </div>
  );
}
