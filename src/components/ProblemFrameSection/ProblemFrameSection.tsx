'use client';

import React, { useState, useRef, useEffect } from 'react';
import styles from './ProblemFrameSection.module.css';
import { fetchApi } from '@/lib/api';

export interface ProblemFrameData {
  title?: string | null;
  problem_frame_title?: string | null;
  text_1?: string | null;
  problem_frame_text_1?: string | null;
  text_2?: string | null;
  problem_frame_text_2?: string | null;
  problem_frame_text?: string | null;
}

interface ProblemFrameSectionProps {
  initialTitle?: string | null;
  initialText1?: string | null;
  initialText2?: string | null;
  initialData?: ProblemFrameData | null;
}

const DEFAULT_TITLE = 'Problem\nFrame';
const DEFAULT_TEXT_1 =
  'Sebagian besar event selesai begitu panggung mati lampu. Ceritanya berhenti di situ padahal justru di situlah brand recall yang sebenarnya baru mulai bekerja.';
const DEFAULT_TEXT_2 =
  'Kami percaya ada cara lain. Cara di mana strategi terasa seperti permainan, dan setiap brief dimainkan habis-habisan sampai babak terakhir.';

const IRIS_LINES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i * 360) / 24;
  const rad = (angle * Math.PI) / 180;
  const r1 = 36;
  const r2 = 88;
  return {
    x1: Number((100 + r1 * Math.cos(rad)).toFixed(2)),
    y1: Number((100 + r1 * Math.sin(rad)).toFixed(2)),
    x2: Number((100 + r2 * Math.cos(rad)).toFixed(2)),
    y2: Number((100 + r2 * Math.sin(rad)).toFixed(2)),
  };
});

function renderTitle(rawTitle: string) {
  const clean = rawTitle.trim().replace(/\.+$/, '');
  if (clean.includes('\n')) {
    const lines = clean.split('\n');
    return (
      <>
        {lines.map((line, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <br />}
            {line.trim()}
          </React.Fragment>
        ))}
        <span className={styles.titleDot}>.</span>
      </>
    );
  }

  const words = clean.split(/\s+/);
  if (words.length > 1) {
    const mid = Math.ceil(words.length / 2);
    const firstHalf = words.slice(0, mid).join(' ');
    const secondHalf = words.slice(mid).join(' ');
    return (
      <>
        {firstHalf}
        <br />
        {secondHalf}
        <span className={styles.titleDot}>.</span>
      </>
    );
  }

  return (
    <>
      {clean}
      <span className={styles.titleDot}>.</span>
    </>
  );
}

function renderProblemText(rawText: string) {
  if (/<[a-z][\s\S]*>/i.test(rawText)) {
    return <span dangerouslySetInnerHTML={{ __html: rawText }} />;
  }

  const parts = rawText.split(/(panggung mati lampu|brand recall)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        if (lower === 'panggung mati lampu') {
          return (
            <span key={idx} className={styles.lightsOutWord}>
              {part}
            </span>
          );
        }
        if (lower === 'brand recall') {
          return (
            <span key={idx} className={styles.recallHighlight}>
              {part}
            </span>
          );
        }
        return part;
      })}
    </>
  );
}

function renderSolutionText(rawText: string) {
  if (/<[a-z][\s\S]*>/i.test(rawText)) {
    return <span dangerouslySetInnerHTML={{ __html: rawText }} />;
  }

  const parts = rawText.split(/(strategi terasa seperti permainan|sampai babak terakhir)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        if (lower === 'strategi terasa seperti permainan') {
          return (
            <span key={idx} className={styles.playHighlight}>
              {part}
            </span>
          );
        }
        if (lower === 'sampai babak terakhir') {
          return (
            <span key={idx} className={styles.finalRoundWord}>
              {part}
            </span>
          );
        }
        return part;
      })}
    </>
  );
}

export default function ProblemFrameSection({
  initialTitle,
  initialText1,
  initialText2,
  initialData,
}: ProblemFrameSectionProps) {
  const [activeBlock, setActiveBlock] = useState<1 | 2 | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const initialT = initialTitle ?? initialData?.title ?? initialData?.problem_frame_title ?? null;
  const initial1 =
    initialText1 ??
    initialData?.text_1 ??
    initialData?.problem_frame_text_1 ??
    initialData?.problem_frame_text ??
    null;
  const initial2 = initialText2 ?? initialData?.text_2 ?? initialData?.problem_frame_text_2 ?? null;

  const [title, setTitle] = useState<string>(initialT || DEFAULT_TITLE);
  const [text1, setText1] = useState<string>(initial1 || DEFAULT_TEXT_1);
  const [text2, setText2] = useState<string>(initial2 || DEFAULT_TEXT_2);

  useEffect(() => {
    if (initialT) setTitle(initialT);
    if (initial1) setText1(initial1);
    if (initial2) setText2(initial2);
  }, [initialT, initial1, initial2]);

  useEffect(() => {
    async function loadProblemFrame() {
      const res = await fetchApi<{ data: ProblemFrameData }>('/problem-frame');
      const data = res?.data;
      if (data) {
        const remoteTitle = data.title || data.problem_frame_title;
        const remoteText1 = data.text_1 || data.problem_frame_text_1 || data.problem_frame_text;
        const remoteText2 = data.text_2 || data.problem_frame_text_2;

        if (remoteTitle) setTitle(remoteTitle);
        if (remoteText1) setText1(remoteText1);
        if (remoteText2) setText2(remoteText2);
      }
    }

    if (!initial1 && !initial2) {
      loadProblemFrame();
    }
  }, [initial1, initial2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="problem-frame"
      className={styles.section}
      data-active={activeBlock ?? 'none'}
      onPointerMove={handlePointerMove}
      aria-labelledby="problem-frame-title"
    >
      {/* Subtle cursor-following stage spotlight */}
      <div className={styles.spotlight} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.layout}>
          {/* ── Left Column: Monumental Title & Stage Iris Graphic ── */}
          <div className={styles.leftColumn}>
            <div className={styles.titleBlock}>
              <h2 id="problem-frame-title" className={styles.title}>
                {renderTitle(title)}
              </h2>
            </div>

            {/* Minimalist geometric stage iris that reacts to active block */}
            <div className={styles.graphicWrap} aria-hidden="true">
              <svg
                viewBox="0 0 200 200"
                fill="none"
                className={styles.irisSvg}
              >
                {IRIS_LINES.map((line, i) => (
                  <line
                    key={i}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                ))}
                <circle cx="100" cy="100" r="10" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* ── Right Column: Two-Part Narrative with Spotlight Focus ── */}
          <div
            className={styles.rightColumn}
            onMouseLeave={() => setActiveBlock(null)}
          >
            {/* Part 01: Panggung Mati Lampu */}
            <article
              className={`${styles.narrativeBlock} ${
                activeBlock === 1 ? styles.blockActive : ''
              } ${activeBlock === 2 ? styles.blockDimmed : ''}`}
              onMouseEnter={() => setActiveBlock(1)}
            >
              <div className={styles.blockHeader}>
                <span className={styles.blockIndex}>01</span>
                <span className={styles.blockLine} aria-hidden="true" />
              </div>

              <p className={styles.paragraphProblem}>
                {renderProblemText(text1)}
              </p>
            </article>

            {/* Part 02: Cara Lain (Play On) */}
            <article
              className={`${styles.narrativeBlock} ${styles.narrativeBlockSecond} ${
                activeBlock === 2 ? styles.blockActive : ''
              } ${activeBlock === 1 ? styles.blockDimmed : ''}`}
              onMouseEnter={() => setActiveBlock(2)}
            >
              <div className={styles.blockHeader}>
                <span className={`${styles.blockIndex} ${styles.blockIndexAccent}`}>02</span>
                <span className={`${styles.blockLine} ${styles.blockLineAccent}`} aria-hidden="true" />
              </div>

              <p className={styles.paragraphSolution}>
                {renderSolutionText(text2)}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
