"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAccessibility } from '@/contexts/AccessibilityContext';

/**
 * Provides butter-smooth inertia/momentum wheel scrolling (Lenis-style)
 * while respecting reduced-motion accessibility settings and inner scroll containers.
 */
export function SmoothScroll() {
  const a11y = useAccessibility();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (a11y.isReduceMotion || prefersReduced) return;

    // Skip on coarse-pointer (touch) devices where native momentum scroll is already optimal
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let isAnimating = false;
    let lastTime = 0;

    const hasScrollableAncestor = (el: HTMLElement | null, deltaY: number): boolean => {
      let node: HTMLElement | null = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if (overflowY === 'auto' || overflowY === 'scroll') {
          const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
          const canScrollUp = deltaY < 0 && node.scrollTop > 1;
          if (canScrollDown || canScrollUp) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(now - lastTime, 48) : 16.6667;
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        lastTime = 0;
        rafId = null;
        return;
      }

      // Frame-rate independent exponential smoothing (snappy & responsive at 60/120/144Hz)
      const factor = 1 - Math.pow(1 - 0.22, dt / 16.6667);
      currentY += diff * factor;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (document.body.style.overflow === 'hidden') return;
      if (hasScrollableAncestor(e.target as HTMLElement | null, e.deltaY)) return;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const rawDelta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      const delta = rawDelta * 1.55;
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta));

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [a11y.isReduceMotion, pathname]);

  return null;
}
