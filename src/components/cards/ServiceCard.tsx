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
}

export function ServiceCard({ title, description, icon: Icon, href, image, pose2Image }: ServiceCardProps) {
  const { trans } = useLanguage();
  const isExternal = href.startsWith('http') || href.startsWith('https://wa.me');

  return (
    <div className="pose-swap-card relative bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 hover:border-[#0284C7]/50 shadow-[0_8px_30px_rgb(0,0,0,0.05)] hover:shadow-[0_14px_38px_rgba(10,35,66,0.12)] hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-500 group flex flex-col h-full z-10 hover:z-20 overflow-hidden">
      {image ? (
        <div className="relative h-44 sm:h-48 w-full flex items-end justify-center bg-gradient-to-b from-sky-50/90 via-blue-50/40 to-white border-b border-slate-100 overflow-hidden shrink-0">
          {/* Subtle Top-Left Icon Badge */}
          <div className="absolute top-3.5 left-3.5 w-9 h-9 bg-white/95 text-[#0B4EA2] rounded-xl flex items-center justify-center shadow-xs ring-1 ring-slate-200/80 group-hover:bg-[#0B2C5D] group-hover:text-white group-hover:ring-[#0B2C5D] transition-colors duration-300 z-10">
            <Icon className="w-4.5 h-4.5" />
          </div>

          {/* 3D Cartoon Character with Smooth Dual-Pose Hover */}
          <div className="group-img relative w-36 h-36 sm:w-40 sm:h-40">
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
        <h3 className="text-[13px] sm:text-[15px] font-bold text-primary-navy mb-1.5 sm:mb-2 group-hover:text-primary-blue transition-colors leading-snug tracking-tight">{title}</h3>
        <p className="text-slate-600 text-xs sm:text-sm mb-4 sm:mb-6 flex-grow leading-relaxed">{description}</p>
        
        {isExternal ? (
          <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center text-xs sm:text-sm font-bold text-primary-blue group-hover:text-primary-navy transition-colors mt-auto"
          >
            <span>{trans('Akses Layanan', 'Access Service')}</span>
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        ) : (
          <Link 
            href={href} 
            className="inline-flex items-center text-xs sm:text-sm font-bold text-primary-blue group-hover:text-primary-navy transition-colors mt-auto"
          >
            <span>{trans('Selengkapnya', 'Learn More')}</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
}

