"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  forceAnimate?: boolean;
}

/**
 * Scroll-driven Reveal Animation.
 * Aktif di seluruh halaman publik agar transisi elemen seragam dengan Beranda,
 * sementara halaman admin tetap instan tanpa beban observer.
 */
export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  forceAnimate = false,
}: FadeInProps) {
  const pathname = usePathname();
  const isAnimated = !pathname?.startsWith("/admin") || forceAnimate;

  if (!isAnimated) {
    return <div className={className}>{children}</div>;
  }

  const directions = {
    up: { y: 20, x: 0 },
    down: { y: -20, x: 0 },
    left: { x: 24, y: 0 },
    right: { x: -24, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', ...directions[direction] }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: 'transform, opacity, filter' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
