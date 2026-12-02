"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface RollingOdometerNumberProps {
  value: string;
  delay?: number;
  duration?: number;
  className?: string;
  replayOnScroll?: boolean;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function RollingOdometerNumber({
  value,
  delay = 0,
  duration = 1100,
  className = '',
  replayOnScroll = false,
}: RollingOdometerNumberProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, {
    once: !replayOnScroll,
    amount: 0.35,
  });

  const chars = value.split('');
  let digitOrder = 0;

  return (
    <span
      ref={containerRef}
      className={`inline-flex items-baseline tabular-nums ${className}`}
      aria-label={value}
    >
      {chars.map((char, idx) => {
        if (char < '0' || char > '9') {
          return (
            <span key={`sep-${idx}`} aria-hidden="true" className="whitespace-pre">
              {char}
            </span>
          );
        }

        const targetDigit = parseInt(char, 10);
        const startY = `-${(10 + targetDigit) * 5}%`;
        const endY = `-${targetDigit * 5}%`;
        const currentOrder = digitOrder++;

        return (
          <span
            key={`digit-${idx}`}
            aria-hidden="true"
            className="relative inline-block overflow-hidden align-baseline"
            style={{ height: '1.08em', lineHeight: '1.08em' }}
          >
            <motion.span
              className="flex flex-col items-center will-change-transform"
              initial={{ y: startY }}
              animate={{ y: isInView ? endY : startY }}
              transition={
                isInView
                  ? {
                      duration: duration / 1000,
                      delay: delay / 1000 + currentOrder * 0.055,
                      ease: [0.25, 0.85, 0.35, 1],
                    }
                  : { duration: 0.01 }
              }
            >
              {DIGITS.map((d, rowIdx) => (
                <span
                  key={rowIdx}
                  className="block text-center"
                  style={{ height: '1.08em', lineHeight: '1.08em' }}
                >
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
