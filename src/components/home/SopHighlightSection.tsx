"use client"

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Building2,
  ListChecks,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
  Pin
} from 'lucide-react';
import { useData, SopItem } from '@/contexts/DataContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';

const CATEGORY_LABELS: Record<string, { id: string; en: string; badgeClass: string }> = {
  'tata-kelola': {
    id: 'Tata Kelola',
    en: 'Governance',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  'perencanaan': {
    id: 'Perencanaan',
    en: 'Planning',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200'
  },
  'pemilihan': {
    id: 'Pemilihan Penyedia',
    en: 'Vendor Selection',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  'kontrak': {
    id: 'Pelaksanaan Kontrak',
    en: 'Contract Execution',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  'kinerja': {
    id: 'Evaluasi Kinerja',
    en: 'Performance',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  'risiko': {
    id: 'Manajemen Risiko',
    en: 'Risk Management',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200'
  }
};

export function SopHighlightSection() {
  const { sopList } = useData();
  const { trans } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const step = Math.max(260, Math.round(container.clientWidth * 0.52));
    container.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleSliderScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const step = Math.max(220, Math.round(container.clientWidth * 0.5));
    const idx = Math.round(container.scrollLeft / step);
    setActiveSlide(idx);
  };

  const scrollToSlide = (idx: number) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const step = Math.max(220, Math.round(container.clientWidth * 0.5));
    container.scrollTo({
      left: idx * step,
      behavior: 'smooth',
    });
    setActiveSlide(idx);
  };

  const activeSops = useMemo(() => {
    const synced = sopList.filter((s) => s.syncFrontend !== false);
    if (activeFilter === 'all') return synced.slice(0, 6);
    return synced.filter((s) => s.kategori === activeFilter).slice(0, 6);
  }, [sopList, activeFilter]);

  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    sopList.forEach((s) => {
      if (s.syncFrontend !== false && s.kategori) {
        cats.add(s.kategori);
      }
    });
    return Array.from(cats);
  }, [sopList]);

  const handleDownload = (sop: SopItem) => {
    if (sop.fileData) {
      const link = document.createElement('a');
      link.href = sop.fileData;
      link.download = sop.fileName || `${sop.kode}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (sop.downloadUrl && sop.downloadUrl !== '#') {
      window.open(sop.downloadUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="sop"
      className="pt-10 pb-16 sm:py-16 md:py-20 bg-white border-b border-slate-100 relative overflow-hidden"
    >
      {/* Rich Kemnaker Blue Wave Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-36 sm:h-52 pointer-events-none select-none"
      >
        <defs>
          <linearGradient id="sop-wave-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.26" />
            <stop offset="50%" stopColor="#64748B" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.26" />
          </linearGradient>
        </defs>
        <path
          d="M0,224 C240,176 480,260 720,216 C960,172 1200,120 1440,176 L1440,320 L0,320 Z"
          fill="url(#sop-wave-blue)"
        />
      </svg>

      {/* Kemnaker RI Blue Logo Watermark */}
      <div
        aria-hidden="true"
        className="absolute right-3 bottom-3 w-36 h-36 sm:right-6 sm:bottom-4 sm:w-[340px] sm:h-[340px] opacity-50 pointer-events-none select-none bg-gradient-to-br from-[#004C97] via-[#0066CC] to-[#2563EB]"
        style={{
          WebkitMaskImage: "url('/logo-kemnaker.png')",
          maskImage: "url('/logo-kemnaker.png')",
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />

      {/* Kemnaker Blue Background Glow Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/55 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-200/45 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <FadeIn direction="up" className="max-w-2xl">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Custom SOP Emblem Logo (60% opacity) */}
              <div
                aria-hidden="true"
                className="w-11 h-11 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center shrink-0 opacity-60 shadow-xs"
              >
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 sm:w-10 sm:h-10"
                >
                  {/* Document Base */}
                  <rect x="12" y="8" width="34" height="44" rx="5" stroke="#1e3a8a" strokeWidth="2.8" fill="#ffffff" />
                  {/* Top Header Bar */}
                  <path d="M20 18H38" stroke="#1e3a8a" strokeWidth="2.8" strokeLinecap="round" />
                  {/* Workflow Step Nodes */}
                  <circle cx="21" cy="28" r="2.6" fill="#d4af37" />
                  <path d="M27 28H38" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="21" cy="36" r="2.6" fill="#1e3a8a" />
                  <path d="M27 36H35" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="21" cy="44" r="2.6" fill="#1e3a8a" />
                  <path d="M27 44H33" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Verified Seal Badge */}
                  <circle cx="44" cy="44" r="11" fill="#0f172a" stroke="#d4af37" strokeWidth="2.4" />
                  <path
                    d="M39.5 44.2L42.6 47.2L48.8 41"
                    stroke="#d4af37"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-navy tracking-tight leading-tight">
                  {trans('Pedoman & Alur Kerja Pengadaan', 'Procurement Workflow & Standards')}
                </h2>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.08} className="shrink-0">
            <Link
              href="/informasi/sop"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2C5D] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors group"
            >
              <span className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center">
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
              <span>{trans('Lihat Semua', 'View all')}</span>
            </Link>
          </FadeIn>
        </div>

        {/* Category Filter Pills (Staggered Drop-Down Scroll Reveal) */}
        {availableCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6 sm:mb-8">
            <motion.button
              type="button"
              onClick={() => setActiveFilter('all')}
              initial={{ opacity: 0, y: -26, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0, type: 'spring', stiffness: 260, damping: 20 }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                activeFilter === 'all'
                  ? 'bg-primary-navy text-white border-primary-navy shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-primary-navy'
              }`}
            >
              {trans('Semua Kategori', 'All Categories')}
            </motion.button>
            {availableCategories.map((cat, idx) => {
              const info = CATEGORY_LABELS[cat];
              return (
                <motion.button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  initial={{ opacity: 0, y: -26, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: (idx + 1) * 0.08,
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    activeFilter === cat
                      ? 'bg-primary-navy text-white border-primary-navy shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-primary-navy'
                  }`}
                >
                  {info ? trans(info.id, info.en) : cat}
                </motion.button>
              );
            })}
          </div>
        )}

        {/* SOP Featured Left Card + Right 2-Card Slider (PETRONAS Editorial Style) */}
        {activeSops.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
            {trans('Belum ada dokumen SOP yang tersedia untuk kategori ini.', 'No SOP documents available for this category.')}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT: 1 Tall Featured SOP Card */}
            {(() => {
              const featured = activeSops[0];
              const catInfo = featured.kategori ? CATEGORY_LABELS[featured.kategori] : null;
              const hasDownload = Boolean(featured.fileData || (featured.downloadUrl && featured.downloadUrl !== '#'));

              return (
                <motion.div
                  key={`${activeFilter}-featured-${featured.id}`}
                  initial={{ opacity: 0, y: -28, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0, ease: [0.22, 1, 0.36, 1] }}
                  className={activeSops.length > 1 ? 'lg:col-span-5' : 'lg:col-span-12'}
                >
                  <div className="relative h-full min-h-[340px] sm:min-h-[410px] rounded-2xl overflow-hidden bg-white/75 backdrop-blur-md text-[#0B2C5D] shadow-[0_12px_36px_rgba(15,23,42,0.08)] border border-slate-200/90 hover:border-blue-300 flex flex-col group transition-all duration-300">
                    {/* Subtle Architectural Grid + Watermark Icon */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.45] pointer-events-none"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(29, 78, 216, 0.08) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    <FileCheck2
                      aria-hidden="true"
                      className="absolute -right-8 bottom-6 w-52 h-52 text-[#1D4ED8]/[0.05] pointer-events-none rotate-[-10deg]"
                    />

                    {/* Top Kop Surat Header Bar */}
                    <div className="relative z-10 bg-white/85 backdrop-blur-sm border-b border-slate-200/80 px-5 py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] shrink-0">
                          <Pin className="w-3.5 h-3.5" />
                          <span>{trans('SOP Utama', 'Featured')}</span>
                        </span>
                        <span className="h-3.5 w-px bg-slate-300 shrink-0" />
                        <span className="font-mono text-[11px] sm:text-xs font-bold text-[#0B2C5D] truncate">
                          {featured.kode}
                        </span>
                      </div>

                      <Link
                        href="/informasi/sop"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white border border-blue-200/90 text-xs font-bold shadow-2xs transition-all shrink-0 group/btn"
                      >
                        <span className="w-4 h-4 rounded-full border border-blue-300 group-hover/btn:border-white/50 flex items-center justify-center transition-colors">
                          <ArrowRight className="w-2.5 h-2.5" />
                        </span>
                        <span>{trans('Lihat Alur', 'Read more')}</span>
                      </Link>
                    </div>

                    {/* Formal Document Sheet Body (Kotak Surat Kaca Transparan) */}
                    <div className="relative z-10 p-4 sm:p-5 flex-1 flex flex-col">
                      <div className="flex-1 rounded-xl bg-white/65 backdrop-blur-sm border border-slate-200/80 p-4 sm:p-5 flex flex-col justify-between">
                        {/* Metadata Header inside Sheet */}
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-slate-200/80 text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold border ${
                                catInfo
                                  ? catInfo.badgeClass
                                  : 'bg-blue-50 text-[#1D4ED8] border-blue-200'
                              }`}
                            >
                              {catInfo ? trans(catInfo.id, catInfo.en) : trans('Standar Operasional', 'Standard Procedure')}
                            </span>
                            <span className="font-medium text-slate-500 text-[11px] sm:text-xs">
                              {featured.tahapanCount} {trans('Tahapan', 'Steps')} · {featured.revisi}
                            </span>
                          </div>

                          <div className="text-[10px] uppercase tracking-[0.16em] text-[#1D4ED8] font-bold mb-1">
                            {trans('Perihal Dokumen', 'Document Subject')}
                          </div>
                          <h3 className="font-extrabold text-[#0B2C5D] text-lg sm:text-xl leading-snug mb-2.5 line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
                            {featured.judul}
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {featured.deskripsi && featured.deskripsi.trim().length > 3
                              ? featured.deskripsi
                              : trans(
                                  'Pedoman standar operasional pelaksanaan pengadaan barang dan jasa pemerintah di lingkungan Kementerian Ketenagakerjaan RI.',
                                  'Standard operating procedure for government procurement at the Ministry of Manpower RI.'
                                )}
                          </p>
                        </div>

                        {/* Document Footer Sign-off */}
                        <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-slate-200/80 text-[11px] sm:text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1.5 truncate max-w-[70%]">
                            <Building2 className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                            <span className="truncate font-medium">{featured.unit}</span>
                          </span>
                          {hasDownload && (
                            <button
                              type="button"
                              onClick={() => handleDownload(featured)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white border border-blue-200/80 font-bold transition-colors cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>{trans('Unduh', 'Download')}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {/* RIGHT: 2-Up Slidable Compact Cards + Bottom Controls */}
            {activeSops.length > 1 && (
              <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
                {/* Horizontal Slidable Track */}
                <div
                  ref={sliderRef}
                  onScroll={handleSliderScroll}
                  className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {activeSops.slice(1).map((sop, idx) => {
                    const catInfo = sop.kategori ? CATEGORY_LABELS[sop.kategori] : null;
                    const hasDownload = Boolean(sop.fileData || (sop.downloadUrl && sop.downloadUrl !== '#'));

                    return (
                      <motion.div
                        key={`${activeFilter}-${sop.id}`}
                        initial={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: false, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: (idx + 1) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className="w-[82%] sm:w-[calc(50%-8px)] shrink-0 snap-start group"
                      >
                        <div className="h-full bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-md overflow-hidden flex flex-col transition-all duration-300">
                          {/* Top Frosted White Visual Panel */}
                          <div className="relative h-44 sm:h-48 bg-white/60 border-b border-slate-200/80 p-4 flex flex-col justify-between">
                            <FileCheck2
                              aria-hidden="true"
                              className="absolute -left-4 -bottom-4 w-32 h-32 text-[#1D4ED8]/[0.06] pointer-events-none"
                            />

                            {/* Top-Right Floating Pill */}
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100/90 text-[#0B2C5D] font-mono text-[10px] font-bold border border-slate-200">
                                {sop.kode}
                              </span>
                              <Link
                                href="/informasi/sop"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white border border-blue-200/90 text-[11px] font-bold shadow-2xs transition-all group/btn"
                              >
                                <span className="w-4 h-4 rounded-full border border-blue-300 group-hover/btn:border-white/50 flex items-center justify-center transition-colors">
                                  <ArrowRight className="w-2.5 h-2.5" />
                                </span>
                                <span>{trans('Lihat Alur', 'Read more')}</span>
                              </Link>
                            </div>

                            {/* Bottom Inside Visual Box: Unit & Download */}
                            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] text-slate-600 pt-2">
                              <span className="inline-flex items-center gap-1.5 truncate max-w-[75%]">
                                <Building2 className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                                <span className="truncate font-medium">{sop.unit}</span>
                              </span>
                              {hasDownload && (
                                <button
                                  type="button"
                                  onClick={() => handleDownload(sop)}
                                  title={trans('Unduh Dokumen SOP', 'Download SOP Document')}
                                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white border border-blue-200/80 transition-colors cursor-pointer shrink-0"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Card Body Text (Inside Frosted Card) */}
                          <div className="p-4 flex-1 flex flex-col justify-between bg-white/70">
                            <div>
                              <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1.5">
                                <span className="font-semibold text-[#1D4ED8]">
                                  {catInfo ? trans(catInfo.id, catInfo.en) : 'SOP'}
                                </span>
                                <span className="text-slate-500 font-medium inline-flex items-center gap-1">
                                  <ListChecks className="w-3 h-3 text-emerald-600" />
                                  {sop.tahapanCount} {trans('Tahapan', 'Steps')}
                                </span>
                              </div>
                              <h3 className="font-extrabold text-[#0B2C5D] text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
                                {sop.judul}
                              </h3>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom Controls Bar: Arrows + Dots (Centered) */}
                <div className="flex items-center justify-center gap-3 pt-5 mt-2">
                    <button
                      type="button"
                      onClick={() => scrollSlider('left')}
                      aria-label={trans('Geser ke kiri', 'Slide left')}
                      className="w-10 h-10 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Dots Indicator */}
                    <div className="hidden sm:flex items-center gap-1.5 px-1">
                      {activeSops.slice(1).map((item, dotIdx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSlide(dotIdx)}
                          aria-label={`Slide ${dotIdx + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            activeSlide === dotIdx
                              ? 'w-6 bg-slate-900'
                              : 'w-2 bg-slate-300 hover:bg-slate-500'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollSlider('right')}
                      aria-label={trans('Geser ke kanan', 'Slide right')}
                      className="w-10 h-10 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
