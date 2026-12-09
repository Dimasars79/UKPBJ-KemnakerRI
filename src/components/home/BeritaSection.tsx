"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/animations/FadeIn';
import { useLanguage } from '@/contexts/LanguageContext';
import { useData } from '@/contexts/DataContext';

export function BeritaSection() {
  const { t, trans } = useLanguage();
  const { newsList } = useData();

  // Filter only published news
  const publishedNews = newsList.filter((item) => item.status === 'Published');
  const loopedNews = publishedNews.length > 0 ? [...publishedNews, ...publishedNews] : [];
  const durationSeconds = Math.max(publishedNews.length * 7, 22);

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
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white/90 hover:text-[#38BDF8] transition-colors group"
            >
              <span>{trans('Lihat semua', 'View all')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </div>

      {/* Continuous Seamless Auto-Gliding Track (No Manual Scroll Needed) */}
      {loopedNews.length > 0 && (
        <div className="relative w-full overflow-hidden group/track">
          {/* Soft Edge Fades */}
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#041424] to-transparent z-20" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#041424] to-transparent z-20" />

          <div
            className="flex w-max gap-8 px-4 animate-berita-marquee group-hover/track:[animation-play-state:paused]"
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            {loopedNews.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/berita/${item.id}`}
                className="group relative w-[280px] sm:w-[320px] lg:w-[350px] shrink-0 rounded-2xl overflow-hidden bg-[#061D34] border border-white/10 hover:border-[#38BDF8]/50 aspect-square block shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={item.imageUrl || `/news/news-${(idx % 3) + 1}.png`}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 350px"
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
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

      <style jsx>{`
        @keyframes beritaMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-berita-marquee {
          animation-name: beritaMarquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </section>
  );
}
