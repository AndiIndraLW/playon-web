'use client';

import { useEffect, useRef } from 'react';
import styles from './CursorSpotlight.module.css';

export default function CursorSpotlight() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const orb = orbRef.current;
    if (!orb) return;

    const pointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (pointerQuery.matches || motionQuery.matches) return;

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let isVisible = false;

    const commitPosition = () => {
      rafId = null;
      orb.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      if (!isVisible) {
        isVisible = true;
        orb.dataset.visible = 'true';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const hide = () => {
      if (isVisible) {
        isVisible = false;
        orb.dataset.visible = 'false';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className={styles.overlay} aria-hidden="true">
      <div ref={orbRef} className={styles.orb} data-visible="false" />
    </div>
  );
}
