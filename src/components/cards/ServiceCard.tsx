import React from 'react';
import { LucideIcon, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { useLanguage } from '@/contexts/LanguageContext';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  image?: string;
  pose2Image?: string;
  actionLabel?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  href,
  image,
  pose2Image,
  actionLabel,
}: ServiceCardProps) {
  const { trans } = useLanguage();
  const isExternal = href.startsWith('http') || href.startsWith('https://wa.me');

  const label =
    actionLabel ||
    (isExternal ? trans('Akses Layanan', 'Access Service') : trans('Selengkapnya', 'Learn More'));

  return (
    <div className="pose-swap-card relative bg-white rounded-2xl border border-slate-200/85 hover:border-[#0284C7]/60 shadow-[0_10px_30px_rgba(4,20,36,0.06)] hover:shadow-[0_18px_42px_rgba(11,44,93,0.14)] hover:-translate-y-1.5 transition-all duration-500 group flex flex-col h-full z-10 hover:z-20 overflow-hidden">
      {image ? (
        <div className="relative h-44 sm:h-48 w-full flex items-end justify-center bg-gradient-to-b from-sky-50/90 via-blue-50/45 to-white border-b border-slate-100 overflow-hidden shrink-0">
          {/* Subtle Dot Matrix */}
          <div className="absolute inset-0 bg-[radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:14px_14px] opacity-35 pointer-events-none" />

          {/* Circular Radial Spotlight Behind Character */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-sky-100/90 via-blue-100/50 to-white ring-1 ring-[#0284C7]/15 group-hover:scale-105 group-hover:ring-[#0284C7]/35 transition-all duration-500 pointer-events-none"
          />

          {/* Top-Left Icon Badge */}
          <div className="absolute top-3.5 left-3.5 w-9 h-9 bg-white/95 text-[#0B4EA2] rounded-xl flex items-center justify-center shadow-xs ring-1 ring-slate-200/80 group-hover:bg-[#0B2C5D] group-hover:text-white group-hover:ring-[#0B2C5D] transition-colors duration-300 z-10">
            <Icon className="w-4.5 h-4.5" />
          </div>

          {/* 3D Cartoon Character with Smooth Dual-Pose Hover */}
          <div className="group-img relative w-36 h-36 sm:w-40 sm:h-40 z-[5]">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 144px, 160px"
              unoptimized
              className="pose-frame-1 object-contain object-bottom transition-opacity duration-300"
            />
            {pose2Image && (
              <Image
                src={pose2Image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 144px, 160px"
                unoptimized
                className="pose-frame-2 object-contain object-bottom opacity-0 transition-opacity duration-300"
              />
            )}
          </div>
        </div>
      ) : null}

      <div className="p-4 sm:p-6 flex flex-col flex-grow">
        {!image && (
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 text-primary-blue rounded-xl flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-primary-navy group-hover:text-white transition-colors duration-300 shadow-xs shrink-0">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        )}
        <h3 className="text-[14px] sm:text-[15.5px] font-extrabold text-[#0B2C5D] mb-1.5 sm:mb-2 group-hover:text-[#0284C7] transition-colors leading-snug tracking-tight">
          {title}
        </h3>
        <p className="text-slate-600 text-xs sm:text-[13px] mb-4 sm:mb-5 flex-grow leading-relaxed">
          {description}
        </p>

        <div className="pt-3.5 border-t border-slate-100 mt-auto">
          {isExternal ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between text-xs sm:text-sm font-bold text-[#0B4EA2] group-hover:text-[#0B2C5D] transition-colors"
            >
              <span>{label}</span>
              <ExternalLink className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#0284C7]" />
            </a>
          ) : (
            <Link
              href={href}
              className="w-full inline-flex items-center justify-between text-xs sm:text-sm font-bold text-[#0B4EA2] group-hover:text-[#0B2C5D] transition-colors"
            >
              <span>{label}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#0284C7]" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

