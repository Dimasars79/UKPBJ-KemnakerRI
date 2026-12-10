"use client";

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Global page-entry transition template.
 * Next.js remounts template.tsx on every route change, delivering a calm,
 * silky-smooth top accent sweep, soft atmospheric veil fade, and gentle reveal.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Top Route Accent Sweep Bar */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.95 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.45, delay: 0.4, ease: 'easeOut' },
        }}
        style={{ transformOrigin: 'left center' }}
        className="fixed top-0 inset-x-0 h-[3px] z-[9999] pointer-events-none bg-gradient-to-r from-[#0B4EA2] via-[#38BDF8] to-[#0284C7] shadow-[0_0_12px_rgba(56,189,248,0.55)]"
      />

      {/* Soft Atmospheric Veil Dissolve (prevents harsh route flash) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.28 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[9998] pointer-events-none bg-gradient-to-b from-[#0B2C5D]/20 via-sky-50/40 to-white/60"
      />

      {/* Silky Page Content Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.995 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col flex-grow"
      >
        {children}
      </motion.div>
    </>
  );
}
