"use client";

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Global page-entry transition template.
 * Next.js remounts template.tsx on every route change, giving each page
 * a clean, noticeable top accent sweep + smooth upward fade-in entrance.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Top Route Accent Sweep Bar */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.35, delay: 0.35, ease: 'easeOut' },
        }}
        style={{ transformOrigin: 'left center' }}
        className="fixed top-0 inset-x-0 h-[3px] z-[9999] pointer-events-none bg-gradient-to-r from-[#0B4EA2] via-[#38BDF8] to-[#0284C7] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
      />

      {/* Smooth Page Content Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col flex-grow"
      >
        {children}
      </motion.div>
    </>
  );
}
