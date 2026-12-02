import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function HeroSection() {
  const { trans } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Sequential scroll-linked fade out (and reverse fade in when scrolling back up)
  // 1. PORTAL disappears first
  const portalOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const portalY = useTransform(scrollYProgress, [0, 0.22], [0, -24]);

  // 2. UKPBJ KEMNAKER disappears second
  const brandOpacity = useTransform(scrollYProgress, [0.12, 0.34], [1, 0]);
  const brandY = useTransform(scrollYProgress, [0.12, 0.34], [0, -24]);

  // 3. Subtitle ("Lihat, pahami, dan akses...") disappears third
  const subOpacity = useTransform(scrollYProgress, [0.24, 0.46], [1, 0]);
  const subY = useTransform(scrollYProgress, [0.24, 0.46], [0, -22]);

  // 4. CTA Button disappears last
  const btnOpacity = useTransform(scrollYProgress, [0.36, 0.56], [1, 0]);
  const btnY = useTransform(scrollYProgress, [0.36, 0.56], [0, -18]);

  const scrollToContent = () => {
    const target = document.getElementById('nilai-utama');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#041424] text-white flex flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-14 lg:pb-16 select-none"
      aria-label="Hero Section UKPBJ Pengadaan Barang dan Jasa"
    >
      {/* 1. Full-Bleed Clean Gedung Kemnaker RI Background + Cinematic Zoom-Out + Bottom-Up Scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          initial={{ scale: 1.09, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/gedung-kemnaker.jpg"
            alt="Gedung Kementerian Ketenagakerjaan Republik Indonesia"
            fill
            priority
            sizes="100vw"
            unoptimized
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#153E75]/75 via-[#153E75]/25 via-30% to-transparent" />
      </div>

      {/* 2. Bottom-Centered Editorial Content (Staggered Slide-Blur + Scroll Fade Out/In) */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="tracking-tight leading-[1.04] mb-4">
            <motion.span style={{ opacity: portalOpacity, y: portalY }} className="block">
              <motion.span
                initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-medium text-white"
              >
                PORTAL
              </motion.span>
            </motion.span>

            <motion.span style={{ opacity: brandOpacity, y: brandY }} className="block mt-1">
              <motion.span
                initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="block text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-black text-[#38BDF8]"
              >
                UKPBJ KEMNAKER
              </motion.span>
            </motion.span>
          </h1>

          <motion.div style={{ opacity: subOpacity, y: subY }}>
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-6 font-normal"
            >
              {trans(
                'Lihat, pahami, dan akses layanan pengadaan barang/jasa Kementerian Ketenagakerjaan RI dalam satu ekosistem yang transparan.',
                'Explore, understand, and access Ministry of Manpower RI public procurement services within one transparent ecosystem.'
              )}
            </motion.p>
          </motion.div>

          <motion.div style={{ opacity: btnOpacity, y: btnY }}>
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={scrollToContent}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-950/40 transition-all duration-200 cursor-pointer group"
              >
                <span>{trans('Lihat Selengkapnya', 'Explore More')}</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
