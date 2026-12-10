"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShieldCheck, Target, Users, BookOpen, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { OrganizationChart } from '@/components/ui/OrganizationChart';

export default function TentangPage() {
  const { trans } = useLanguage();
  const [activePhoto, setActivePhoto] = useState(0);

  const heroPhotos = [
    {
      src: '/konsultasi-ukpbj.jpg',
      alt: trans('Tim & Konsultasi Pengadaan UKPBJ Kemnaker RI', 'UKPBJ Kemnaker RI Procurement Team'),
      badge: trans('Transparan & Akuntabel', 'Transparent & Accountable'),
    },
    {
      src: '/galeri-hero-bg.jpg',
      alt: trans('Pimpinan dan Jajaran UKPBJ Kemnaker RI', 'UKPBJ Kemnaker RI Leadership & Team'),
      badge: trans('Sinergi Tata Kelola', 'Governance Synergy'),
    },
    {
      src: '/lapangan-pengadaan.jpg',
      alt: trans('Pengawasan Lapangan Pengadaan Kemnaker RI', 'MoM RI Field Procurement Supervision'),
      badge: trans('Pengawasan & Mutu', 'Quality & Supervision'),
    },
    {
      src: '/gedung-kemnaker.jpg',
      alt: trans('Gedung Kementerian Ketenagakerjaan Republik Indonesia', 'Ministry of Manpower RI Building'),
      badge: trans('Kemnaker RI', 'Ministry of Manpower RI'),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % 4);
    }, 10000);
    return () => clearInterval(timer);
  }, [activePhoto]);

  const values = [
    {
      title: trans('Integritas', 'Integrity'),
      desc: trans(
        'Bertindak jujur, transparan, dan menghindari konflik kepentingan dalam seluruh proses pengadaan.',
        'Acting honestly, transparently, and avoiding conflicts of interest in all procurement processes.'
      ),
      icon: <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />,
    },
    {
      title: trans('Profesionalisme', 'Professionalism'),
      desc: trans(
        'Menjalankan tugas dengan kompetensi tinggi dan sesuai dengan peraturan perundang-undangan.',
        'Executing duties with high competence and in compliance with laws and regulations.'
      ),
      icon: <Target className="w-5 h-5 text-[#38BDF8]" />,
    },
    {
      title: trans('Kolaboratif', 'Collaborative'),
      desc: trans(
        'Membangun kerja sama yang baik dengan seluruh pihak dan pemangku kepentingan.',
        'Building good cooperation with all parties and stakeholders.'
      ),
      icon: <Users className="w-5 h-5 text-[#38BDF8]" />,
    },
    {
      title: trans('Inovatif', 'Innovative'),
      desc: trans(
        'Terus mengembangkan sistem dan metode pengadaan untuk mencapai efisiensi maksimal.',
        'Continuously developing procurement systems and methods to achieve maximum efficiency.'
      ),
      icon: <BookOpen className="w-5 h-5 text-[#38BDF8]" />,
    },
  ];

  const missions = [
    trans(
      'Meningkatkan kualitas sumber daya manusia pengadaan yang berintegritas.',
      'Enhance the quality of procurement human resources with high integrity.'
    ),
    trans(
      'Mewujudkan sistem pengadaan yang transparan dan terintegrasi berbasis teknologi informasi.',
      'Realize a transparent and integrated IT-based procurement system.'
    ),
    trans(
      'Memberikan pelayanan prima kepada seluruh pemangku kepentingan dan penyedia.',
      'Deliver excellent service to all stakeholders and vendors.'
    ),
    trans(
      'Menerapkan prinsip tata kelola pemerintahan yang baik (Good Corporate Governance).',
      'Implement principles of Good Governance.'
    ),
  ];

  const faqs = [
    {
      q: trans(
        'Bagaimana cara mendaftar sebagai penyedia di SPSE Kemnaker?',
        'How to register as a vendor in MoM SPSE?'
      ),
      a: trans(
        'Penyedia dapat mendaftar secara online melalui portal SPSE Kemnaker, kemudian membawa dokumen asli verifikasi ke kantor LPSE/UKPBJ Kemnaker untuk aktivasi akun.',
        'Vendors can register online through the MoM SPSE portal, then bring original verification documents to the LPSE/UKPBJ office for account activation.'
      ),
    },
    {
      q: trans(
        'Di mana melihat jadwal pengumuman tender aktif?',
        'Where to view active tender announcement schedules?'
      ),
      a: trans(
        'Seluruh jadwal tender aktif dapat dipantau langsung melalui menu Agenda dan portal SPSE resmi Kemnaker RI secara transparan dan real-time.',
        'All active tender schedules can be monitored directly through the Agenda menu and official SPSE portal transparently and in real-time.'
      ),
    },
    {
      q: trans(
        'Apakah ada biaya dalam proses pengadaan barang dan jasa?',
        'Are there any fees in the procurement process?'
      ),
      a: trans(
        'Seluruh layanan pengadaan barang dan jasa serta verifikasi di UKPBJ Kemnaker adalah 100% GRATIS dan bebas dari segala bentuk pungutan liar.',
        'All procurement and verification services at UKPBJ Kemnaker are 100% FREE and free from any illegal levies.'
      ),
    },
    {
      q: trans(
        'Bagaimana mengajukan konsultasi pengadaan barang dan jasa?',
        'How to request procurement consultation?'
      ),
      a: trans(
        'Anda dapat menggunakan menu Layanan atau menghubungi Helpdesk UKPBJ melalui tombol kontak yang tersedia.',
        'You can use the Services menu or contact the UKPBJ Helpdesk via the available contact button.'
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow">
        {/* 1. SPLIT EDITORIAL HERO + TEAM PHOTO (EDGE-TO-EDGE ATMOSPHERIC BACKGROUND) */}
        <section className="relative bg-gradient-to-br from-[#F4F9FF] via-[#E6F1FF] to-[#D8E9FF] py-12 sm:py-16 lg:py-20 overflow-hidden border-b border-blue-100/80">
          {/* Edge-to-Edge Ambient Aurora Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-[#38BDF8]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-20 w-[560px] h-[560px] rounded-full bg-[#0284C7]/15 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[360px] rounded-full bg-white/55 blur-[90px]"
          />

          {/* Edge-to-Edge Dot-Matrix Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: 'radial-gradient(#0B4EA2 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Edge-to-Edge Flowing Dotted Particle Ribbon Wave (Routed cleanly below left text) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-55 sm:opacity-70"
          >
            <defs>
              <linearGradient id="tentangWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0B4EA2" stopOpacity="0.25" />
                <stop offset="40%" stopColor="#0284C7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
              </linearGradient>

              <pattern id="tentangDotLarge" width="11" height="11" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="2.1" fill="white" />
              </pattern>

              <pattern id="tentangDotFine" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle cx="2.5" cy="2.5" r="1.25" fill="white" />
              </pattern>

              <mask id="tentangDottedWaveMask">
                <path
                  d="M-60,405 C320,400 620,375 880,245 C1100,135 1290,90 1500,115"
                  stroke="url(#tentangDotLarge)"
                  strokeWidth="92"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M-60,418 C380,415 720,350 1040,295 C1240,260 1380,220 1500,245"
                  stroke="url(#tentangDotFine)"
                  strokeWidth="62"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                />
              </mask>
            </defs>

            <rect
              width="1440"
              height="420"
              fill="url(#tentangWaveGrad)"
              mask="url(#tentangDottedWaveMask)"
            />
          </svg>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Editorial Text & Cardless Metrics */}
              <div className="lg:col-span-6">
                <FadeIn direction="up">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
                    {trans('Profil & Tata Kelola Instansi', 'Institutional Profile & Governance')}
                  </span>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B2C5D] tracking-tight leading-[1.12] mb-4">
                    {trans('Unit Kerja Pengadaan Barang & Jasa Kemnaker RI', 'Procurement Work Unit of Kemnaker RI')}
                  </h1>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                    {trans(
                      'Pusat keunggulan pengadaan pemerintah yang berpegang teguh pada prinsip transparansi, profesionalisme, dan akuntabilitas berstandar nasional.',
                      'Government procurement center of excellence firmly adhering to the principles of transparency, professionalism, and national-standard accountability.'
                    )}
                  </p>

                  {/* Cardless Key Metrics */}
                  <div className="mt-8 pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 divide-x divide-slate-200/80 max-w-lg">
                    <div>
                      <p className="text-xl sm:text-2xl font-extrabold text-[#0B2C5D] tabular-nums">44</p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                        {trans('Satuan Kerja', 'Work Units')}
                      </p>
                    </div>
                    <div className="pl-4 sm:pl-6">
                      <p className="text-xl sm:text-2xl font-extrabold text-[#0B2C5D] tabular-nums">100%</p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5">e-Procurement</p>
                    </div>
                    <div className="pl-4 sm:pl-6">
                      <p className="text-xl sm:text-2xl font-extrabold text-[#0284C7]">
                        {trans('Standar', 'National')}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                        {trans('Nasional', 'Standard')}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* Right: 4-Photo Showcase with Loading Indicator Inside Bottom Capsule */}
              <div className="lg:col-span-6">
                <FadeIn direction="left">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/10 border border-slate-200/80 aspect-[16/10] bg-[#041424]">
                    {/* Animated Photo Crossfade */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePhoto}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={heroPhotos[activePhoto].src}
                          alt={heroPhotos[activePhoto].alt}
                          fill
                          priority
                          quality={100}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          unoptimized
                          className="object-cover object-center"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Bottom Dynamic Capsule with Built-In 10s Loading Bar */}
                    <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-2">
                      <div className="relative overflow-hidden inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/80 text-xs font-bold text-[#0B2C5D]">
                        <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                        <span>{heroPhotos[activePhoto].badge}</span>

                        {/* Segmented Dots Inside Capsule */}
                        <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                          {heroPhotos.map((photo, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActivePhoto(idx)}
                              aria-label={`${trans('Tampilkan foto', 'Show photo')} ${idx + 1}: ${photo.badge}`}
                              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                idx === activePhoto
                                  ? 'w-4 bg-[#0284C7]'
                                  : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                              }`}
                            />
                          ))}
                        </div>

                        {/* 10s Linear Loading Progress Bar Along Capsule Bottom Edge */}
                        <div
                          aria-hidden="true"
                          className="absolute bottom-0 inset-x-0 h-[3px] bg-slate-200/70"
                        >
                          <motion.div
                            key={`capsule-progress-${activePhoto}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 10, ease: 'linear' }}
                            style={{ transformOrigin: 'left center' }}
                            className="h-full w-full bg-gradient-to-r from-[#0B4EA2] via-[#0284C7] to-[#38BDF8]"
                          />
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-[#041424]/70 backdrop-blur-md text-[11px] font-bold font-mono text-white border border-white/15">
                        {String(activePhoto + 1).padStart(2, '0')} / {String(heroPhotos.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 2. OPEN EDITORIAL VISI & MISI */}
        <section id="visi-misi" className="scroll-mt-28 py-14 sm:py-20 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Left: Visi Quote */}
              <div className="lg:col-span-5">
                <FadeIn direction="up">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
                    {trans('Visi', 'Vision')}
                  </span>
                  <blockquote className="border-l-[3px] border-[#0B4EA2] pl-5 sm:pl-6 text-lg sm:text-xl font-bold text-[#0B2C5D] leading-relaxed">
                    &ldquo;
                    {trans(
                      'Menjadi Unit Kerja Pengadaan Barang/Jasa Pemerintah yang Profesional, Modern, dan Berintegritas Tinggi untuk Mewujudkan Pengadaan yang Kredibel dan Akuntabel.',
                      'To become a Professional, Modern, and High-Integrity Government Procurement Unit to Realize Credible and Accountable Procurement.'
                    )}
                    &rdquo;
                  </blockquote>
                </FadeIn>
              </div>

              {/* Right: Numbered Misi List */}
              <div className="lg:col-span-7">
                <FadeIn direction="up" delay={0.08}>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
                    {trans('Misi', 'Mission')}
                  </span>
                  <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                    {missions.map((mission, idx) => (
                      <div key={idx} className="py-4 flex items-start gap-4">
                        <span className="text-xs font-extrabold font-mono text-[#0284C7] pt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                          {mission}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FULL-BLEED DEEP NAVY MAKLUMAT PELAYANAN & NILAI DASAR */}
        <section id="maklumat" className="scroll-mt-28 py-16 sm:py-20 bg-[#041424] text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-72 rounded-full bg-[#0284C7]/15 blur-[120px]"
          />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
            <FadeIn direction="up">
              <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2.5">
                  {trans('Komitmen Pelayanan Publik', 'Public Service Commitment')}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4">
                  {trans('Maklumat Pelayanan UKPBJ Kemnaker RI', 'Service Charter of UKPBJ MoM RI')}
                </h2>
                <blockquote className="text-slate-300 text-xs sm:text-base italic leading-relaxed">
                  &ldquo;
                  {trans(
                    'Dengan ini, kami pimpinan dan seluruh jajaran Unit Kerja Pengadaan Barang/Jasa Kementerian Ketenagakerjaan RI menyatakan sanggup menyelenggarakan pelayanan pengadaan sesuai standar pelayanan yang telah ditetapkan, dan apabila tidak menepati janji ini, kami siap menerima sanksi sesuai peraturan perundang-undangan yang berlaku.',
                    'We, the leadership and staff of the Goods/Services Procurement Unit of the Ministry of Manpower RI, declare our commitment to providing procurement services according to established service standards, and should we fail to fulfill this promise, we are prepared to accept sanctions in accordance with applicable laws and regulations.'
                  )}
                  &rdquo;
                </blockquote>
              </div>
            </FadeIn>

            {/* 4 Core Values — Hairline Grid */}
            <FadeIn direction="up" delay={0.08}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
                {values.map((val, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-[#041424] hover:bg-[#07203B] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {val.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1.5">{val.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 4. STRUKTUR ORGANISASI & FAQ */}
        <section className="py-14 sm:py-20 bg-gradient-to-b from-white via-sky-50/35 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-16">
            {/* Struktur Organisasi */}
            <div id="struktur-organisasi" className="scroll-mt-28">
              <SectionHeading
                title={trans('Struktur Organisasi', 'Organizational Structure')}
                subtitle={trans('Bagan struktur kepengurusan UKPBJ', 'UKPBJ management structure chart')}
              />
              <div className="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-8 border border-slate-200/80 shadow-lg shadow-blue-950/5 overflow-x-auto">
                <OrganizationChart />
              </div>
            </div>

            {/* FAQ Section — Clean Open Grid */}
            <div id="faq" className="scroll-mt-28">
              <SectionHeading
                title={trans('Pertanyaan Umum (FAQ)', 'Frequently Asked Questions (FAQ)')}
                subtitle={trans(
                  'Informasi seputar pertanyaan yang sering diajukan terkait UKPBJ',
                  'Information on frequently asked questions about UKPBJ'
                )}
              />
              <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200/80 border border-slate-200/80 rounded-2xl overflow-hidden">
                {faqs.map((item, idx) => (
                  <div key={idx} className="bg-white p-5 sm:p-7 hover:bg-sky-50/40 transition-colors">
                    <h4 className="text-sm sm:text-base font-bold text-[#0B2C5D] mb-2">{item.q}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
