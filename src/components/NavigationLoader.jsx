'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import LoadingSlider from './LoadingSlider';

export default function NavigationLoader() {
  const pathname = usePathname();

  const [visible, setVisible] = useState(true);
  const [isDone, setIsDone] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const visibleRef = useRef(true);
  const initialMountRef = useRef(true);
  const showTimerRef = useRef(null);
  const finishTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const safetyTimerRef = useRef(null);

  const clearAllTimers = () => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    showTimerRef.current = null;
    finishTimerRef.current = null;
    hideTimerRef.current = null;
    safetyTimerRef.current = null;
  };

  const completeAndHide = (holdBeforeFadeMs = 180) => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

    setIsDone(true);

    finishTimerRef.current = setTimeout(() => {
      setIsExiting(true);
      hideTimerRef.current = setTimeout(() => {
        visibleRef.current = false;
        setVisible(false);
        setIsDone(false);
        setIsExiting(false);
      }, 280);
    }, holdBeforeFadeMs);
  };

  const startLoaderWithDelay = (delayMs = 60) => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

    const openLoader = () => {
      visibleRef.current = true;
      setVisible(true);
      setIsDone(false);
      setIsExiting(false);

      // Prevent loader from staying stuck if navigation cancels silently
      safetyTimerRef.current = setTimeout(() => {
        if (visibleRef.current) {
          completeAndHide(120);
        }
      }, 8000);
    };

    if (delayMs <= 0) {
      openLoader();
    } else {
      showTimerRef.current = setTimeout(openLoader, delayMs);
    }
  };

  // 1. Handle initial site open / full page load delay
  useEffect(() => {
    let cancelled = false;
    const isFirstVisit =
      typeof window !== 'undefined' && !window.sessionStorage.getItem('oxavyn_initial_loaded');

    const finishInitialLoad = () => {
      if (cancelled) return;
      try {
        window.sessionStorage.setItem('oxavyn_initial_loaded', '1');
      } catch {
        // ignore storage restrictions
      }
      completeAndHide(isFirstVisit ? 260 : 80);
    };

    if (document.readyState === 'complete') {
      // Wait briefly on very first visit so user sees the progress bar complete cleanly
      const bootTimer = setTimeout(finishInitialLoad, isFirstVisit ? 450 : 60);
      return () => {
        cancelled = true;
        clearTimeout(bootTimer);
      };
    }

    const onWindowLoad = () => {
      finishInitialLoad();
    };

    window.addEventListener('load', onWindowLoad, { once: true });
    // Safety fallback if a third-party image/video hangs window.load
    const fallbackTimer = setTimeout(finishInitialLoad, 4500);

    return () => {
      cancelled = true;
      window.removeEventListener('load', onWindowLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  // 2. Listen for internal <Link> / <a> clicks and browser back/forward navigation
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;

      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const hrefAttr = anchor.getAttribute('href');
      if (!hrefAttr || hrefAttr.startsWith('#') || hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('tel:')) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;

        const currentRoute = `${window.location.pathname}${window.location.search}`;
        const nextRoute = `${nextUrl.pathname}${nextUrl.search}`;
        if (nextRoute === currentRoute) return;

        startLoaderWithDelay(60);
      } catch {
        // ignore malformed href
      }
    };

    const handlePopState = () => {
      startLoaderWithDelay(60);
    };

    document.addEventListener('click', handleDocumentClick, false);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleDocumentClick, false);
      window.removeEventListener('popstate', handlePopState);
      clearAllTimers();
    };
  }, []);

  // 3. Complete and fade out loader as soon as the new route has committed
  useEffect(() => {
    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }

    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }

    if (visibleRef.current) {
      completeAndHide(160);
    }
  }, [pathname]);

  if (!visible) return null;

  return <LoadingSlider isDone={isDone} isExiting={isExiting} />;
}
