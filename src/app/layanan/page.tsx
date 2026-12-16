"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { FadeIn } from '@/components/animations/FadeIn';
import {
  Monitor, FileText, HelpCircle,
  MessageSquare, Building2, Mail, Newspaper,
  ExternalLink, ArrowRight, Briefcase, Users
} from 'lucide-react';

export default function LayananPage() {
  const { trans } = useLanguage();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const services = [
    {
      title: "LPSE",
      actionLabel: trans("Akses Portal SPSE", "Access SPSE Portal"),
      description: trans(
        "Layanan Pengadaan Secara Elektronik untuk penyelenggaraan tender dan e-purchasing pengadaan barang/jasa.",
        "Electronic Procurement Service for managing tenders and e-purchasing for goods/services procurement."
      ),
      icon: Monitor,
      href: "https://spse.inaproc.id/lkpp",
      image: "/layanan/lpse.png",
      pose2Image: "/layanan/lpse-pose2.png",
    },
    {
      title: "SIKaP",
      actionLabel: trans("Akses SIKaP", "Access SIKaP"),
      description: trans(
        "Sistem Informasi Kinerja Penyedia untuk mengelola kualifikasi dan rekam jejak data vendor terpusat.",
        "Vendor Performance Information System to manage centralized vendor qualifications and track record."
      ),
      icon: FileText,
      href: "https://sikap.inaproc.id/",
      image: "/layanan/sikap.png",
      pose2Image: "/layanan/sikap-pose2.png",
    },
    {
      title: trans("Layanan Deklarasi dan Lapor", "Declaration & Reporting Services"),
      actionLabel: trans("Buka Portal Lapor", "Open Report Portal"),
      description: trans(
        "Sampaikan laporan, deklarasi benturan kepentingan (COI), atau pengaduan pengadaan secara resmi melalui portal UKPBJ.",
        "Submit reports, conflict of interest (COI) declarations, or procurement complaints officially via the UKPBJ portal."
      ),
      icon: HelpCircle,
      href: "https://deklarasi-coi-kemnaker.vercel.app/",
      image: "/layanan/lapor.png",
      pose2Image: "/layanan/lapor-pose2.png",
    },
    {
      title: trans("Layanan Berita", "News Services"),
      actionLabel: trans("Baca Berita Terkini", "Read Latest News"),
      description: trans(
        "Pusat warta terkini, siaran pers, pengumuman pemenang lelang, dan publikasi resmi pengadaan barang/jasa.",
        "Latest news center, press releases, tender award announcements, and official procurement publications."
      ),
      icon: Newspaper,
      href: "/berita",
      image: "/layanan/berita.png",
      pose2Image: "/layanan/berita-pose2.png",
    }
  ];

  const activeService = services[activeServiceIdx];
  const ActiveIcon = activeService.icon;
  const isExternalActive =
    activeService.href.startsWith('http') || activeService.href.startsWith('https://wa.me');

  const roleAccessGroups = [
    {
      role: trans("Calon Penyedia / Pelaku Usaha", "Prospective Vendors / Businesses"),
      subtitle: trans(
        "Akses langsung portal pendaftaran, kualifikasi vendor, dan transaksi pengadaan.",
        "Direct access to registration, vendor qualification, and procurement portals."
      ),
      icon: Briefcase,
      links: [
        { label: "LPSE / SPSE", href: "https://spse.inaproc.id/lkpp", external: true },
        { label: "SIKaP", href: "https://sikap.inaproc.id/", external: true },
        { label: trans("Katalog Elektronik V.6", "E-Catalog V.6"), href: "https://katalog.inaproc.id/", external: true },
      ],
    },
    {
      role: trans("Satuan Kerja / PPK", "Work Units / Commitment Officers"),
      subtitle: trans(
        "Dukungan perencanaan RUP, regulasi resmi, dan materi panduan teknis pengadaan.",
        "Support for RUP planning, official regulations, and procurement technical guides."
      ),
      icon: Building2,
      links: [
        { label: "SiRUP LKPP", href: "https://sirup.inaproc.id/sirup/loginctr/index", external: true },
        { label: trans("Peraturan PBJ", "Procurement Regulations"), href: "/informasi/peraturan", external: false },
        { label: trans("Pusat Edukasi PBJ", "Procurement Education"), href: "/informasi/edukasi", external: false },
      ],
    },
    {
      role: trans("Masyarakat & Media", "Public & Media"),
      subtitle: trans(
        "Pantau transparansi anggaran, berita resmi, serta kanal pelaporan & integritas.",
        "Monitor budget transparency, official news, and reporting & integrity channels."
      ),
      icon: Users,
      links: [
        { label: trans("Monitoring Anggaran", "Budget Monitoring"), href: "/monitoring", external: false },
        { label: trans("Layanan Berita", "News Services"), href: "/berita", external: false },
        { label: trans("Deklarasi & Lapor", "Declaration & Report"), href: "https://deklarasi-coi-kemnaker.vercel.app/", external: true },
      ],
    },
  ];

  const tickerItems = [
    trans(
      'LAYANAN PENGADAAN BARANG/JASA UKPBJ KEMNAKER RI — TRANSPARAN, AKUNTABEL, DAN TERINTEGRASI',
      'UKPBJ MINISTRY OF MANPOWER RI PROCUREMENT SERVICES — TRANSPARENT, ACCOUNTABLE, AND INTEGRATED'
    ),
    trans(
      'SELURUH LAYANAN PENDAFTARAN, VERIFIKASI, DAN KONSULTASI TIDAK DIPUNGUT BIAYA (BEBAS PUNGLI)',
      'ALL REGISTRATION, VERIFICATION, AND CONSULTATION SERVICES ARE FREE OF CHARGE'
    ),
    trans(
      'LAYANAN HELPDESK LPSE: SENIN – JUMAT PUKUL 08.00 – 16.00 WIB (GEDUNG B LT. 3 KEMNAKER RI)',
      'LPSE HELPDESK HOURS: MONDAY – FRIDAY 08:00 – 16:00 WIB (BUILDING B 3RD FLOOR MOM RI)'
    ),
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/40 pb-20">
        {/* HERO SECTION - Cardless Interactive 4-Character Kemnaker Stage */}
        <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-br from-[#041424] via-[#0B2C5D] to-[#0B4EA2]">
          {/* Subtle Dot Matrix & Spotlight Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.12] pointer-events-none" />
          <div className="absolute -top-24 right-0 w-96 h-96 bg-[#38BDF8]/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#0284C7]/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
            {/* 4 3D Cartoon Characters Standing Freely on Blue Stage (No Card Widgets) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-end pt-2">
              {services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.title}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className="group relative flex flex-col items-center text-center focus:outline-none cursor-pointer pb-4"
                  >
                    {/* Soft Stage Spotlight Behind Active/Hovered Character */}
                    <div
                      aria-hidden="true"
                      className={`absolute bottom-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full blur-2xl transition-all duration-500 pointer-events-none ${
                        isActive
                          ? 'bg-[#38BDF8]/35 scale-110'
                          : 'bg-[#38BDF8]/10 scale-95 group-hover:bg-[#38BDF8]/25'
                      }`}
                    />

                    {/* 3D Cartoon Character (Static) */}
                    <div
                      className={`relative w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 144px, 192px"
                        unoptimized
                        className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(4,20,36,0.5)]"
                      />
                    </div>

                    {/* Minimalist Label & Active Underline */}
                    <span
                      className={`mt-2 text-xs sm:text-sm font-extrabold tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span
                      className={`mt-2 h-[3px] rounded-full transition-all duration-300 ${
                        isActive ? 'w-14 bg-[#38BDF8]' : 'w-6 bg-white/20 group-hover:w-10 group-hover:bg-white/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Open Cardless Detail Strip for Selected Service */}
            <div className="mt-4 pt-6 border-t border-white/15">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-4 max-w-2xl">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#38BDF8]/35 text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1">
                        {activeService.title}
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                        {activeService.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isExternalActive ? (
                      <a
                        href={activeService.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white hover:bg-sky-50 text-[#0B2C5D] font-bold text-xs sm:text-sm py-3 px-5 rounded-xl transition-all shadow-md active:scale-95"
                      >
                        <span>{activeService.actionLabel}</span>
                        <ExternalLink className="w-4 h-4 text-[#0284C7]" />
                      </a>
                    ) : (
                      <Link
                        href={activeService.href}
                        className="inline-flex items-center gap-2 bg-white hover:bg-sky-50 text-[#0B2C5D] font-bold text-xs sm:text-sm py-3 px-5 rounded-xl transition-all shadow-md active:scale-95"
                      >
                        <span>{activeService.actionLabel}</span>
                        <ArrowRight className="w-4 h-4 text-[#0284C7]" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* LOWER CONTENT AREA */}
        <div className="relative">
          {/* Subtle Dot Pattern + Ambient Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
          <div className="absolute top-12 -left-24 w-96 h-96 bg-blue-500/8 rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-sky-400/10 rounded-full blur-[120px] pointer-events-none" />

          {/* SECTION: AKSES LAYANAN BERDASARKAN PERAN PENGGUNA */}
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-12 sm:pt-16 relative z-10">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200/80">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-1.5">
                    {trans('Navigasi Cepat Portal', 'Quick Portal Navigation')}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2C5D] tracking-tight">
                    {trans('Akses Layanan Berdasarkan Peran', 'Role-Based Service Access')}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md">
                  {trans(
                    'Pilih peran Anda untuk langsung menuju layanan dan kanal informasi resmi yang sesuai.',
                    'Choose your role to jump directly to the relevant official services and portals.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                {roleAccessGroups.map((group) => {
                  const GroupIcon = group.icon;
                  return (
                    <div
                      key={group.role}
                      className="flex flex-col justify-between rounded-2xl bg-white/95 border border-slate-200/85 p-5 sm:p-6 shadow-2xs hover:border-[#0284C7]/50 hover:shadow-md transition-all"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0B4EA2] ring-1 ring-sky-200/80 flex items-center justify-center shrink-0">
                            <GroupIcon className="w-5 h-5" />
                          </div>
                          <h3 className="text-sm sm:text-base font-extrabold text-[#0B2C5D] leading-snug">
                            {group.role}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                          {group.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-3.5 border-t border-slate-100">
                        {group.links.map((item) =>
                          item.external ? (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200/90 hover:border-[#0284C7]/50 text-xs font-bold text-[#0B2C5D] hover:text-[#0284C7] transition-colors"
                            >
                              <span>{item.label}</span>
                              <ExternalLink className="w-3 h-3 text-[#0284C7]" />
                            </a>
                          ) : (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200/90 hover:border-[#0284C7]/50 text-xs font-bold text-[#0B2C5D] hover:text-[#0284C7] transition-colors"
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="w-3 h-3 text-[#0284C7]" />
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Formal Running Text Ticker */}
              <div
                aria-label={trans('Informasi Layanan Resmi UKPBJ', 'Official UKPBJ Service Information')}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-sky-50/90 via-white to-sky-50/90 border border-slate-200/80 py-3 overflow-hidden group/ticker shadow-2xs"
              >
                <div className="flex w-max animate-layanan-ticker group-hover/ticker:[animation-play-state:paused]">
                  {[0, 1].map((dupIdx) => (
                    <div key={dupIdx} className="flex items-center shrink-0">
                      {tickerItems.map((item, idx) => (
                        <div key={idx} className="flex items-center shrink-0">
                          <span className="text-[11px] sm:text-xs font-bold tracking-wider text-[#0B2C5D] whitespace-nowrap px-6">
                            {item}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" aria-hidden="true" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <style jsx>{`
                @keyframes layananTicker {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(-50%);
                  }
                }
                .animate-layanan-ticker {
                  animation: layananTicker 34s linear infinite;
                }
              `}</style>
            </FadeIn>
          </section>

          {/* SECTION: CONSOLIDATED HELPDESK & CONSULTATION BANNER */}
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl mt-12 sm:mt-14 relative z-10">
            <FadeIn direction="up">
              <div className="group/helpdesk relative rounded-3xl p-6 sm:p-7 lg:px-9 lg:py-7 overflow-hidden bg-gradient-to-br from-[#041424] via-[#0B2C5D] to-[#0B4EA2] text-white border border-[#38BDF8]/20 shadow-xl">
                {/* Subtle Ambient Glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#38BDF8]/15 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0284C7]/20 rounded-full blur-[90px] pointer-events-none" />

                {/* Signature Curved Ribbon Swoop Inside Helpdesk Banner */}
                <svg
                  className="absolute right-0 bottom-0 h-full w-64 sm:w-96 pointer-events-none select-none"
                  viewBox="0 0 360 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="helpdeskSwoopBlue" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.18" />
                      <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.48" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M40,180 C165,155 265,105 360,25 L360,180 Z"
                    fill="url(#helpdeskSwoopBlue)"
                  />
                  <path
                    d="M140,180 C235,155 305,115 360,65 L360,180 Z"
                    fill="#38BDF8"
                    fillOpacity="0.16"
                  />
                </svg>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                  {/* Left: Info + Dual Action Buttons */}
                  <div className="max-w-xl flex-1">
                    <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight mb-2.5">
                      {trans('Butuh Bantuan Teknis atau Konsultasi Pengadaan?', 'Need Technical Assistance or Procurement Consultation?')}
                    </h2>

                    <p className="text-slate-200/90 text-xs sm:text-sm leading-relaxed mb-5">
                      {trans(
                        'Tim Helpdesk LPSE dan Pokja UKPBJ Kemnaker RI siap membantu kendala teknis SPSE, aktivasi akun penyedia, hingga pendampingan regulasi pengadaan.',
                        'The MoM LPSE Helpdesk and UKPBJ Pokja team are ready to assist with SPSE technical issues, vendor account activation, and procurement regulatory guidance.'
                      )}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href="https://wa.me/628988180009"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-50 text-[#0B2C5D] font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-95"
                      >
                        <MessageSquare className="w-4 h-4 text-[#0284C7]" />
                        <span>{trans('Chat WhatsApp Helpdesk', 'Chat WhatsApp Helpdesk')}</span>
                      </a>
                      <a
                        href="mailto:lpse@kemnaker.go.id"
                        className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs py-2.5 px-4 rounded-xl transition-all backdrop-blur-xs"
                      >
                        <Mail className="w-4 h-4 text-[#38BDF8]" />
                        <span>{trans('Kirim Email LPSE', 'Send LPSE Email')}</span>
                      </a>
                    </div>
                  </div>

                  {/* Right: 3D Cartoon Helpdesk Duo (Full-Body) */}
                  <div className="relative flex items-center justify-center shrink-0 self-center lg:pr-2">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 m-auto w-44 h-44 rounded-full bg-[#38BDF8]/20 blur-2xl pointer-events-none"
                    />
                    <div className="relative w-56 h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-[296px]">
                      <Image
                        src="/layanan/helpdesk.png"
                        alt={trans('Tim Helpdesk UKPBJ Kemnaker RI', 'UKPBJ MoM RI Helpdesk Team')}
                        fill
                        sizes="(max-width: 640px) 224px, 288px"
                        unoptimized
                        className="object-contain object-center drop-shadow-[0_14px_24px_rgba(4,20,36,0.45)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
