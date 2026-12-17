"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * Global page-entry transition template.
 * Matches Beranda's signature cinematic slide-blur reveal on every route change.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <div className="flex flex-col flex-grow">{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.94 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1, ease: 'easeOut' }}
      className="flex flex-col flex-grow"
    >
      {children}
    </motion.div>
  );
}
