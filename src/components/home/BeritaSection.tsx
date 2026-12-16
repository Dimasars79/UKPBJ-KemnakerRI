"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from '@/components/animations/FadeIn';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';

export function BeritaSection() {
  const { t, trans } = useLanguage();
  const { newsList } = useData();

  // Filter only published news
  const publishedNews = newsList.filter((item) => item.status === 'Published');
  const loopedNews = publishedNews.length > 0 ? [...publishedNews, ...publishedNews] : [];

  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(0);
  const isCardHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);
  const manualPauseUntilRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || loopedNews.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const half = el.scrollWidth / 2;
      if (
        half > 0 &&
        !isCardHoveredRef.current &&
        !isDraggingRef.current &&
        now >= manualPauseUntilRef.current
      ) {
        posRef.current += speedPxPerSec * dt;
        if (posRef.current >= half) {
          posRef.current -= half;
        }
        el.scrollLeft = posRef.current;
      } else {
        posRef.current = el.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [loopedNews.length]);

  const slideBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;

    // Wrap cleanly before sliding left from start
    if (direction === -1 && el.scrollLeft < 380) {
      el.scrollLeft += half;
      posRef.current = el.scrollLeft;
    } else if (direction === 1 && el.scrollLeft + el.clientWidth > el.scrollWidth - 380) {
      el.scrollLeft -= half;
      posRef.current = el.scrollLeft;
    }

    manualPauseUntilRef.current = performance.now() + 550;
    el.scrollBy({ left: direction * 380, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }

    const half = el.scrollWidth / 2;
    let nextScroll = dragStartScrollRef.current - dx;
    if (half > 0) {
      if (nextScroll < 0) {
        nextScroll += half;
        dragStartScrollRef.current += half;
      } else if (nextScroll >= half) {
        nextScroll -= half;
        dragStartScrollRef.current -= half;
      }
    }
    el.scrollLeft = nextScroll;
    posRef.current = nextScroll;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      didDragRef.current = false;
    }, 50);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#041424] text-white relative overflow-hidden" id="berita">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header (PETRONAS Inside Energy Asia Style) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <FadeIn direction="left">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
              {trans('Publikasi & Warta', 'Publications & Updates')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {t('home.news_title')}
            </h2>
          </FadeIn>

          <FadeIn direction="right">
            <div className="flex items-center gap-3">
              {/* Manual Slide Controls */}
              {loopedNews.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => slideBy(-1)}
                    aria-label={trans('Geser berita ke kiri', 'Slide news left')}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0284C7] border border-white/15 hover:border-[#38BDF8] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => slideBy(1)}
                    aria-label={trans('Geser berita ke kanan', 'Slide news right')}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0284C7] border border-white/15 hover:border-[#38BDF8] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <Link
                href="/berita"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white/90 hover:text-[#38BDF8] transition-colors group ml-1"
              >
                <span>{trans('Lihat semua', 'View all')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Continuous Seamless Auto-Running + Slidable/Draggable Track */}
      {loopedNews.length > 0 && (
        <div className="relative w-full">
          {/* Soft Edge Fades */}
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#041424] to-transparent z-20" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#041424] to-transparent z-20" />

          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`flex gap-6 sm:gap-8 px-4 overflow-x-auto select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {loopedNews.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/berita/${item.id}`}
                draggable={false}
                onClick={(e) => {
                  if (didDragRef.current) {
                    e.preventDefault();
                  }
                }}
                onMouseEnter={() => {
                  isCardHoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  isCardHoveredRef.current = false;
                }}
                className="group relative w-[280px] sm:w-[320px] lg:w-[350px] shrink-0 rounded-2xl overflow-hidden bg-[#061D34] border border-white/10 hover:border-[#38BDF8]/50 aspect-square block shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={item.imageUrl || `/news/news-${(idx % 3) + 1}.png`}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 350px"
                  unoptimized
                  draggable={false}
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/90 via-[#041424]/40 via-45% to-transparent group-hover:from-[#041424]/95 group-hover:via-[#041424]/60 transition-colors duration-300" />

                {/* Bottom Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 text-white flex flex-col justify-end">
                  <div className="px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 transform transition-transform duration-300 ease-out">
                    <span className="inline-block text-[11px] font-semibold text-slate-200/85 mb-1.5">
                      {item.date}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors line-clamp-2 leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200/90 line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>

                  {/* Blue Gradient Bar — only on "Baca lebih lanjut" when hovered */}
                  <div className="grid grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 transition-all duration-300 ease-out">
                    <div className="overflow-hidden">
                      <div className="px-5 py-3 sm:px-6 sm:py-3.5 border-t border-white/20 bg-gradient-to-b from-[#0284C7]/95 via-[#0B4EA2]/95 to-[#0B2C5D] flex items-center justify-end">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-white translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                          <span>{trans('Baca lebih lanjut', 'Read more')}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
