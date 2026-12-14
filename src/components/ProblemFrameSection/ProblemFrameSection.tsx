'use client';

import React, { useState, useEffect } from 'react';
import styles from './ProblemFrameSection.module.css';
import { fetchApi } from '@/lib/api';
import AnimatedLogogram from '@/components/AnimatedLogogram';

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

  useEffect(() => {
    if (activeBlock === 1) {
      document.documentElement.style.setProperty('--cursor-glow-rgb', '244, 180, 58');
    } else {
      document.documentElement.style.removeProperty('--cursor-glow-rgb');
    }

    return () => {
      document.documentElement.style.removeProperty('--cursor-glow-rgb');
    };
  }, [activeBlock]);

  return (
    <section
      id="problem-frame"
      className={styles.section}
      data-active={activeBlock ?? 'none'}
      aria-labelledby="problem-frame-title"
    >

      <div className={styles.container}>
        <div className={styles.layout}>
          {/* ── Left Column: Monumental Title & Animated Play-On Logogram ── */}
          <div className={styles.leftColumn}>
            <div className={styles.titleBlock}>
              <h2 id="problem-frame-title" className={styles.title}>
                {renderTitle(title)}
              </h2>
            </div>

            {/* Kinetic Play-On logogram that reacts to active narrative block */}
            <div className={styles.graphicWrap} aria-hidden="true">
              <AnimatedLogogram
                variant="stage"
                mood={activeBlock === 1 ? 'dim' : activeBlock === 2 ? 'ignite' : 'idle'}
              />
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
              <div className={styles.blockHeader} aria-hidden="true">
                <span className={styles.blockLine} />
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
              <div className={styles.blockHeader} aria-hidden="true">
                <span className={`${styles.blockLine} ${styles.blockLineAccent}`} />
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
