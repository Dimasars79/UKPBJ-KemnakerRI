"use client";

import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export interface AgendaSpotlightItem {
  id?: string | number;
  title: string;
  category?: string;
  date?: string;
  time?: string;
  location?: string;
  organizer?: string;
  description?: string;
  zoomUrl?: string;
}

interface AgendaSpotlightSliderProps {
  agendas: AgendaSpotlightItem[];
  onSelectAgenda?: (agenda: AgendaSpotlightItem) => void;
  embedded?: boolean;
  className?: string;
}

const PANEL_GRADIENTS = [
  'from-[#041424] via-[#0B2C5D] to-[#0E4A8A]',
  'from-[#06182E] via-[#0B3C78] to-[#0284C7]',
  'from-[#041424] via-[#0A2540] to-[#1D4ED8]',
];

/**
 * Clean split-screen spotlight showcase at the bottom of the Agenda page,
 * explaining active UKPBJ agendas with smooth slide navigation.
 */
export function AgendaSpotlightSlider({
  agendas,
  onSelectAgenda,
  embedded = false,
  className,
}: AgendaSpotlightSliderProps) {
  const { trans } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const fallbackSlides: AgendaSpotlightItem[] = [
    {
      title: trans(
        'Sosialisasi & Bimbingan Teknis PBJ',
        'Procurement Socialization & Technical Guidance'
      ),
      category: trans('Sosialisasi', 'Socialization'),
      description: trans(
        'Pendampingan regulasi terbaru, tata cara e-Katalog, serta penguatan kapasitas PPK dan Pejabat Pengadaan di lingkungan Kemnaker RI.',
        'Guidance on the latest regulations, e-Catalogue procedures, and capacity building for procurement officers at the Ministry of Manpower.'
      ),
    },
    {
      title: trans(
        'Aanwijzing & Evaluasi Tender Terpadu',
        'Integrated Tender Aanwijzing & Evaluation'
      ),
      category: trans('Tender & Seleksi', 'Tender & Selection'),
      description: trans(
        'Pemberian penjelasan dokumen pemilihan secara transparan bagi calon penyedia agar proses kompetisi berjalan objektif dan akuntabel.',
        'Transparent explanation of selection documents for prospective vendors to ensure an objective and accountable bidding process.'
      ),
    },
    {
      title: trans(
        'Rapat Koordinasi & Monitoring Pengadaan',
        'Procurement Coordination & Monitoring Meeting'
      ),
      category: trans('Rapat Koordinasi', 'Coordination'),
      description: trans(
        'Sinkronisasi realisasi paket RUP, jadwal pelaksanaan kontrak, dan pengendalian mutu pekerjaan di seluruh satuan kerja.',
        'Synchronizing RUP package realization, contract execution timelines, and quality control across all work units.'
      ),
    },
  ];

  const slides = agendas.length > 0 ? agendas.slice(0, 5) : fallbackSlides;
  const safeIndex = activeIndex % slides.length;
  const nextIndex = (safeIndex + 1) % slides.length;

  const currentSlide = slides[safeIndex];
  const nextSlide = slides[nextIndex];
  const currentGradient = PANEL_GRADIENTS[safeIndex % PANEL_GRADIENTS.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleDetailClick = () => {
    if (agendas.length > 0 && onSelectAgenda) {
      onSelectAgenda(currentSlide);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-label={trans('Sorotan Agenda UKPBJ', 'UKPBJ Agenda Spotlight')}
      className={className || (embedded ? 'w-full' : 'w-full mt-12 sm:mt-16')}
    >
      <div
        className={`relative w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#041424] ${
          embedded
            ? 'rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5'
            : ''
        }`}
      >
        {/* LEFT / ACTIVE AGENDA PANEL (7 cols) */}
        <div
          className={`relative lg:col-span-7 min-h-[340px] sm:min-h-[380px] bg-gradient-to-br ${currentGradient} px-6 py-12 sm:px-10 lg:px-14 flex flex-col justify-center overflow-hidden transition-colors duration-500`}
        >
          {/* Ambient Blue Glow & Concentric Geometric Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-[#38BDF8]/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-[#38BDF8]/15"
          />

          {/* Subtle Blue Dot-Matrix Diagonal Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 bottom-6 w-80 h-36 -rotate-12 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(#38BDF8 3.5px, transparent 3.5px)',
              backgroundSize: '14px 14px',
              maskImage: 'linear-gradient(to right, black 35%, transparent 95%)',
              WebkitMaskImage: 'linear-gradient(to right, black 35%, transparent 95%)',
            }}
          />

          <div className="relative z-10 max-w-xl">
            {currentSlide.category && (
              <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-2.5">
                {currentSlide.category}
                {currentSlide.date ? ` · ${currentSlide.date}` : ''}
              </span>
            )}

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] mb-3">
              {currentSlide.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed line-clamp-3 mb-7 max-w-lg">
              {currentSlide.description ||
                trans(
                  'Agenda resmi Unit Kerja Pengadaan Barang/Jasa Kemnaker RI untuk mendukung koordinasi dan pelaksanaan pengadaan yang transparan.',
                  'Official UKPBJ Kemnaker RI activity supporting transparent procurement coordination and execution.'
                )}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDetailClick}
                className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold text-white hover:text-[#38BDF8] transition-colors cursor-pointer group"
              >
                <span className="w-8 h-8 rounded-full border border-white/60 group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span>
                  {agendas.length > 0
                    ? trans('Lihat detail agenda', 'Read agenda details')
                    : trans('Jelajahi kalender', 'Explore calendar')}
                </span>
              </button>

              {slides.length > 1 && (
                <div className="inline-flex items-center gap-1.5 pl-4 border-l border-white/20">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={trans('Agenda sebelumnya', 'Previous agenda')}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-bold text-slate-200/90 tabular-nums px-1">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={trans('Agenda berikutnya', 'Next agenda')}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT / NEXT AGENDA PREVIEW PANEL (5 cols, Soft Sky-Blue Canvas) */}
        <div
          onClick={slides.length > 1 ? handleNext : undefined}
          className={`relative lg:col-span-5 min-h-[220px] sm:min-h-[260px] lg:min-h-[380px] bg-gradient-to-br from-[#E0F2FE] via-[#DBEAFE] to-[#EFF6FF] px-6 py-10 sm:px-10 flex flex-col justify-between overflow-hidden ${
            slides.length > 1 ? 'cursor-pointer group' : ''
          }`}
        >
          {/* Soft Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 w-64 h-64 rounded-full bg-[#38BDF8]/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-56 h-56 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(#0284C7 3px, transparent 3px)',
              backgroundSize: '14px 14px',
              maskImage: 'radial-gradient(circle at right center, black 20%, transparent 72%)',
              WebkitMaskImage:
                'radial-gradient(circle at right center, black 20%, transparent 72%)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0284C7]">
              {trans('Agenda Berikutnya', 'Next Agenda')}
            </span>
            <span className="w-8 h-8 rounded-full bg-white/80 border border-sky-200 text-[#0B4EA2] flex items-center justify-center group-hover:bg-[#0B4EA2] group-hover:text-white group-hover:border-[#0B4EA2] transition-all">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>

          <div className="relative z-10 mt-6">
            {nextSlide.category && (
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#0284C7] mb-1.5">
                {nextSlide.category}
              </span>
            )}
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0B2C5D] group-hover:text-[#0284C7] transition-colors leading-snug mb-2">
              {nextSlide.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
              {nextSlide.description ||
                trans(
                  'Klik untuk melihat ringkasan agenda kegiatan UKPBJ Kemnaker RI selanjutnya.',
                  'Click to preview the next UKPBJ Kemnaker RI activity agenda.'
                )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
