"use client"

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Building2,
  ListChecks,
  FileCheck2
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
      {/* Rich Kemnaker Blue Wave Lines Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-36 sm:h-52 pointer-events-none select-none"
      >
        <defs>
          <linearGradient id="sop-wave-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D3B8E" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="sop-wave-blue-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M0,224 C240,176 480,260 720,216 C960,172 1200,120 1440,176 L1440,320 L0,320 Z"
          fill="url(#sop-wave-blue)"
        />
        <path
          d="M0,248 C300,200 540,280 840,224 C1080,180 1280,152 1440,192"
          fill="none"
          stroke="url(#sop-wave-blue-stroke)"
          strokeWidth="2.5"
        />
        <path
          d="M0,268 C360,216 620,292 920,238 C1140,198 1300,182 1440,212"
          fill="none"
          stroke="url(#sop-wave-blue-stroke)"
          strokeWidth="1.8"
        />
      </svg>

      {/* Kemnaker RI Blue Logo Watermark */}
      <div
        aria-hidden="true"
        className="absolute right-3 bottom-3 w-36 h-36 sm:right-6 sm:bottom-4 sm:w-[340px] sm:h-[340px] opacity-[0.24] sm:opacity-[0.20] pointer-events-none select-none bg-gradient-to-br from-[#004C97] via-[#0066CC] to-[#2563EB]"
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
          <FadeIn direction="left" className="max-w-2xl">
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

          <FadeIn direction="right" className="shrink-0">
            <Link
              href="/informasi/sop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-navy hover:bg-primary-blue text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all duration-200 group"
            >
              <span>{trans('Lihat Semua SOP', 'View All SOPs')}</span>
              <ArrowRight className="w-4 h-4 text-accent-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>

        {/* Category Filter Pills */}
        {availableCategories.length > 0 && (
          <FadeIn direction="up" delay={0.05} className="flex flex-wrap items-center gap-2 mb-6 sm:mb-8">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                activeFilter === 'all'
                  ? 'bg-primary-navy text-white border-primary-navy shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-primary-navy'
              }`}
            >
              {trans('Semua Kategori', 'All Categories')}
            </button>
            {availableCategories.map((cat) => {
              const info = CATEGORY_LABELS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    activeFilter === cat
                      ? 'bg-primary-navy text-white border-primary-navy shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-primary-navy'
                  }`}
                >
                  {info ? trans(info.id, info.en) : cat}
                </button>
              );
            })}
          </FadeIn>
        )}

        {/* SOP Cards Grid */}
        {activeSops.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
            {trans('Belum ada dokumen SOP yang tersedia untuk kategori ini.', 'No SOP documents available for this category.')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {activeSops.map((sop, idx) => {
              const catInfo = sop.kategori ? CATEGORY_LABELS[sop.kategori] : null;
              const hasDownload = Boolean(sop.fileData || (sop.downloadUrl && sop.downloadUrl !== '#'));

              return (
                <motion.div
                  key={`${activeFilter}-${sop.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="h-full bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 hover:border-blue-300 p-3.5 sm:p-5 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group">
                    <div>
                      {/* Top Badge Row */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-mono text-[10px] sm:text-[11px] font-bold border border-slate-200">
                          <FileCheck2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary-blue" />
                          {sop.kode}
                        </span>
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          {catInfo && (
                            <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold border ${catInfo.badgeClass}`}>
                              {trans(catInfo.id, catInfo.en)}
                            </span>
                          )}
                          <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 border border-slate-200 text-[9px] sm:text-[10px] font-semibold">
                            {sop.revisi}
                          </span>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-extrabold text-slate-900 text-[13px] sm:text-base leading-snug mb-1.5 sm:mb-2 group-hover:text-primary-blue transition-colors line-clamp-2">
                        {sop.judul}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3 sm:mb-4">
                        {sop.deskripsi || trans('Pedoman standar operasional pelaksanaan pengadaan barang dan jasa pemerintah di lingkungan Kemnaker RI.', 'Standard operating procedure for procurement at the Ministry of Manpower.')}
                      </p>
                    </div>

                    <div>
                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-slate-500 pt-2.5 sm:pt-3 border-t border-slate-100 mb-2.5 sm:mb-3">
                        <span className="inline-flex items-center gap-1 truncate max-w-[60%]">
                          <Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate font-medium">{sop.unit}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-primary-navy shrink-0">
                          <ListChecks className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600" />
                          <span>{sop.tahapanCount} {trans('Tahapan', 'Steps')}</span>
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Link
                          href="/informasi/sop"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl bg-slate-100 hover:bg-primary-navy text-slate-800 hover:text-white text-[11px] sm:text-xs font-bold transition-colors"
                        >
                          <span>{trans('Lihat Alur SOP', 'View Workflow')}</span>
                          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </Link>
                        {hasDownload && (
                          <button
                            type="button"
                            onClick={() => handleDownload(sop)}
                            title={trans('Unduh Dokumen SOP', 'Download SOP Document')}
                            className="inline-flex items-center justify-center p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-200 hover:border-blue-600 transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
