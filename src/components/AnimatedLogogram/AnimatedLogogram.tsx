import React from 'react';
import styles from './AnimatedLogogram.module.css';

export type LogogramVariant = 'stage' | 'overlay' | 'watermark';
export type LogogramMood = 'idle' | 'dim' | 'ignite';

export interface AnimatedLogogramProps {
  /** Tint color for the logogram silhouette (CSS color or variable). Defaults to currentColor / #ffffff. */
  color?: string;
  /** Optional glow color (CSS color or rgba). Defaults to color. */
  glowColor?: string;
  /** Visual & animation preset tailored to placement context. */
  variant?: LogogramVariant;
  /** Interactive state driven by parent hover/focus (e.g. ProblemFrameSection). */
  mood?: LogogramMood;
  /** Stagger offset (e.g. "0s", "-2.2s") so sibling instances breathe organically out of phase. */
  animationDelay?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Creative animated Play-On logogram backed by `/assets/logo/logogram.png`.
 *
 * Uses CSS `mask-image` so the PNG silhouette can be dynamically tinted to any
 * brand accent, illuminated by a sweeping stage-light sheen, and paired with
 * concentric play-beacon ripples centered on the right-side play dial (74.2%, 50%).
 */
export default function AnimatedLogogram({
  color,
  glowColor,
  variant = 'stage',
  mood = 'idle',
  animationDelay,
  className = '',
  style,
}: AnimatedLogogramProps) {
  const customVars = {
    ...(color ? { '--lg-color': color } : {}),
    ...(glowColor ? { '--lg-glow': glowColor } : {}),
    ...(animationDelay ? { '--lg-delay': animationDelay } : {}),
    ...style,
  } as React.CSSProperties;

  return (
    <div
      className={`${styles.root} ${styles[variant]} ${className}`}
      data-mood={mood}
      style={customVars}
      aria-hidden="true"
    >
      {/* Ambient halo + concentric play-button ripples anchored at the dial center */}
      <div className={styles.beaconLayer}>
        <span className={styles.beaconGlow} />
        <span className={`${styles.beaconRing} ${styles.beaconRingPrimary}`} />
        <span className={`${styles.beaconRing} ${styles.beaconRingSecondary}`} />
      </div>

      {/* Masked PNG silhouette with kinetic switch-on light sheen */}
      <div className={styles.kineticBody}>
        <div className={styles.logogramMask}>
          <span className={styles.sheenBeam} />
        </div>
        {/* Subtle chromatic echo layer for depth on ignition / hover */}
        <div className={styles.echoMask} />
      </div>
    </div>
  );
}
