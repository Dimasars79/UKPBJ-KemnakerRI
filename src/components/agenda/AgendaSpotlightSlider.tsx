"use client";

import React, { useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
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

/**
 * Responsive Agenda Spotlight & Interactive Queue:
 * - PC: 2-column balanced layout (Left active spotlight + Right clickable agenda list)
 * - Mobile: Compact stacked layout with zero wasted whitespace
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
      date: trans('Jadwal Berkala', 'Periodic Schedule'),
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
      date: trans('Sesuai Paket Tender', 'Per Tender Package'),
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
      date: trans('Evaluasi Bulanan', 'Monthly Evaluation'),
      description: trans(
        'Sinkronisasi realisasi paket RUP, jadwal pelaksanaan kontrak, dan pengendalian mutu pekerjaan di seluruh satuan kerja.',
        'Synchronizing RUP package realization, contract execution timelines, and quality control across all work units.'
      ),
    },
  ];

  const slides = agendas.length > 0 ? agendas.slice(0, 4) : fallbackSlides;
  const safeIndex = activeIndex % slides.length;
  const currentSlide = slides[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleDetailClick = (item: AgendaSpotlightItem = currentSlide) => {
    if (agendas.length > 0 && onSelectAgenda) {
      onSelectAgenda(item);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-label={trans('Sorotan Agenda UKPBJ', 'UKPBJ Agenda Spotlight')}
      className={className || (embedded ? 'w-full' : 'w-full mt-10 sm:mt-14')}
    >
      <div
        className={`relative w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-white border-t border-slate-200/80 ${
          embedded
            ? 'rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xl shadow-blue-950/5'
            : ''
        }`}
      >
        {/* LEFT: ACTIVE AGENDA SPOTLIGHT (6 cols on PC, compact top on Mobile) */}
        <div className="relative lg:col-span-6 bg-gradient-to-br from-[#041424] via-[#0B2C5D] to-[#0B4EA2] text-white px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10 flex flex-col justify-between overflow-hidden">
          {/* Subtle Dot Matrix & Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#38BDF8]/15 blur-[90px]"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#38BDF8]/35 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#7DD3FC]">
                {currentSlide.category || trans('Agenda UKPBJ', 'UKPBJ Agenda')}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={trans('Agenda sebelumnya', 'Previous agenda')}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-bold tabular-nums text-slate-200 px-1">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={trans('Agenda berikutnya', 'Next agenda')}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight leading-snug mb-2.5">
              {currentSlide.title}
            </h3>

            {currentSlide.description && (
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed line-clamp-3 mb-5 max-w-xl">
                {currentSlide.description}
              </p>
            )}
          </div>

          <div className="relative z-10 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-slate-200">
              {currentSlide.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{currentSlide.date}</span>
                </span>
              )}
              {currentSlide.time && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{currentSlide.time}</span>
                </span>
              )}
              {currentSlide.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span className="truncate max-w-[180px]">{currentSlide.location}</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleDetailClick(currentSlide)}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-sky-50 text-[#0B2C5D] font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <span>
                {agendas.length > 0
                  ? trans('Lihat Detail', 'View Details')
                  : trans('Jelajahi Kalender', 'Explore Calendar')}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0284C7]" />
            </button>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE CALENDAR AGENDA LIST (6 cols on PC, clean list on Mobile) */}
        <div className="lg:col-span-6 bg-gradient-to-br from-slate-50 via-white to-sky-50/60 px-5 py-6 sm:px-8 sm:py-8 lg:px-10 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0284C7]">
              {agendas.length > 0
                ? trans('Daftar Agenda Kalender', 'Calendar Agenda List')
                : trans('Program Agenda Utama', 'Key Agenda Programs')}
            </span>
            <span className="text-[11px] font-semibold text-slate-400">
              {slides.length} {trans('Agenda', 'Items')}
            </span>
          </div>

          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {slides.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={`${item.id ?? item.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full py-3 px-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer rounded-lg my-0.5 ${
                    isSelected
                      ? 'bg-sky-50/90 text-[#0B2C5D]'
                      : 'hover:bg-slate-100/70 text-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span
                      className={`mt-1 w-2 h-2 rounded-full shrink-0 transition-colors ${
                        isSelected ? 'bg-[#0284C7]' : 'bg-slate-300'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs sm:text-sm font-bold truncate ${
                          isSelected ? 'text-[#0B2C5D]' : 'text-slate-800'
                        }`}
                      >
                        {item.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500 mt-0.5">
                        {item.category && <span className="font-semibold text-[#0B4EA2]">{item.category}</span>}
                        {item.date && (
                          <>
                            <span>•</span>
                            <span>{item.date}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#0284C7] translate-x-0.5' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
