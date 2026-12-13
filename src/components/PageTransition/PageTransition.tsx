'use client';

import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  Suspense,
} from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import styles from './PageTransition.module.css';

interface PageTransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

type TransitionPhase = 'idle' | 'entering' | 'holding' | 'leaving';

function PathWatcher({ onChange }: { onChange: (fullPath: string) => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const full = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    onChange(full);
  }, [pathname, searchParams, onChange]);

  return null;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const [isActive, setIsActive] = useState(false);

  const pendingTargetRef = useRef<string | null>(null);
  const currentPathRef = useRef<string>('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAllTimers = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (fallbackTimeoutRef.current) {
      clearTimeout(fallbackTimeoutRef.current);
      fallbackTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return clearAllTimers;
  }, []);

  const startLeaving = useCallback(() => {
    clearAllTimers();
    // Scroll cleanly to the top of the new page under the cover
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setPhase('leaving');

    // Panel exit transition: 0.55s + 0.21s stagger = 0.76s; wait 850ms buffer
    timeoutRef.current = setTimeout(() => {
      setPhase('idle');
      setIsActive(false);
      pendingTargetRef.current = null;
      timeoutRef.current = null;
    }, 850);
  }, []);

  const handlePathChange = useCallback(
    (fullPath: string) => {
      const prevPath = currentPathRef.current;
      currentPathRef.current = fullPath;

      // If we were transitioning and the route changed to target, start revealing
      if (phase === 'entering' || phase === 'holding') {
        if (prevPath && prevPath !== fullPath) {
          startLeaving();
        }
      }
    },
    [phase, startLeaving]
  );

  const navigate = useCallback(
    (destination: string) => {
      if (phase !== 'idle' || isActive) return;

      // Parse target URL
      let targetUrl: URL;
      try {
        targetUrl = new URL(destination, window.location.href);
      } catch {
        return;
      }

      // Requirement: only animate redirects to the same website
      if (targetUrl.origin !== window.location.origin) {
        window.location.href = destination;
        return;
      }

      const targetPathAndSearch = targetUrl.pathname + targetUrl.search + targetUrl.hash;
      const currentPathAndSearch =
        window.location.pathname + window.location.search + window.location.hash;

      // If clicking same page/hash, skip redirect transition
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search
      ) {
        if (targetUrl.hash) {
          const id = targetUrl.hash.replace('#', '');
          const elem = document.getElementById(id);
          elem?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      pendingTargetRef.current = targetPathAndSearch;

      // Prefetch destination route immediately
      try {
        router.prefetch(targetPathAndSearch);
      } catch {
        // no-op
      }

      // Step 1: activate overlay
      setIsActive(true);

      // Step 2: Double rAF to ensure browser paints initial translateX(100%) before animating
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase('entering');
        });
      });

      // Step 3: At ~800ms, panel 4 (Black) has fully slid into view. Execute router navigation.
      timeoutRef.current = setTimeout(() => {
        setPhase('holding');
        router.push(targetPathAndSearch);

        // Fallback safety: if path change event is not detected within 1500ms, reveal anyway
        fallbackTimeoutRef.current = setTimeout(() => {
          startLeaving();
        }, 1500);
      }, 800);
    },
    [phase, isActive, router, startLeaving]
  );

  // Global click interceptor for all internal link redirects
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      // Ignore modified clicks (cmd, ctrl, shift, alt) -> open in new tab
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Left click only
      if (e.button !== 0) return;
      if (e.defaultPrevented) return;

      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;

      // Ignore explicit target="_blank" etc.
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      // Ignore clicks inside the global NavMenu overlay (NavMenu has its own animated close transition)
      if (anchor.closest('[role="dialog"]') || anchor.closest('#global-nav-menu')) {
        return;
      }

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      // In-page hash jumps (#section) should not trigger redirect animation
      if (rawHref.startsWith('#')) return;

      // Ignore mailto, tel, javascript protocols
      if (
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:') ||
        rawHref.startsWith('sms:')
      ) {
        return;
      }

      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
        return;
      }

      // REQUIREMENT: "only on when redirect to the same website"
      if (targetUrl.origin !== window.location.origin) {
        return; // External website -> let browser handle normally
      }

      // If it's the exact same page & search query, do not animate
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search
      ) {
        return;
      }

      // Intercept and trigger redirect animation
      e.preventDefault();
      navigate(anchor.href);
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, [navigate]);

  const overlayClasses = [
    styles.overlay,
    isActive ? styles.isActive : '',
    phase === 'entering' ? styles.isEntering : '',
    phase === 'holding' ? styles.isHolding : '',
    phase === 'leaving' ? styles.isLeaving : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <PageTransitionContext.Provider
      value={{
        navigate,
        isTransitioning: phase !== 'idle',
      }}
    >
      <Suspense fallback={null}>
        <PathWatcher onChange={handlePathChange} />
      </Suspense>

      {children}

      {/* ─── The four staggered transition panels matching header menu animation ─── */}
      <div
        className={overlayClasses}
        aria-hidden={phase === 'idle'}
        id="global-page-transition"
      >
        <div className={`${styles.panel} ${styles.panel1}`} aria-hidden="true" />
        <div className={`${styles.panel} ${styles.panel2}`} aria-hidden="true" />
        <div className={`${styles.panel} ${styles.panel3}`} aria-hidden="true" />
        <div className={`${styles.panel} ${styles.panel4}`} aria-hidden="true" />
      </div>
    </PageTransitionContext.Provider>
  );
}
