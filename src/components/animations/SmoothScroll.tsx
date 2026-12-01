"use client";

import { useEffect } from 'react';
import { useAccessibility } from '@/contexts/AccessibilityContext';

/**
 * Provides butter-smooth inertia/momentum wheel scrolling (Lenis-style)
 * while respecting reduced-motion accessibility settings and inner scroll containers.
 */
export function SmoothScroll() {
  const a11y = useAccessibility();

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

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        rafId = null;
        return;
      }

      currentY += diff * 0.11;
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
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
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
  }, [a11y.isReduceMotion]);

  return null;
}
