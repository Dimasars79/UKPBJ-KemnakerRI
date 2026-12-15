"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShieldCheck, Target, Users, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { OrganizationChart } from '@/components/ui/OrganizationChart';

export default function TentangPage() {
  const { trans } = useLanguage();
  const [activePhoto, setActivePhoto] = useState(0);

  const heroPhotos = [
    {
      src: '/tentang/integritas.jpg',
      alt: trans('Integritas Pengadaan UKPBJ Kemnaker RI', 'Integrity in UKPBJ Kemnaker RI Procurement'),
      badge: trans('Integritas', 'Integrity'),
      title: trans('Integritas dalam Setiap Tahapan Pengadaan', 'Integrity in Every Procurement Stage'),
      desc: trans(
        'Bertindak jujur, transparan, dan menghindari konflik kepentingan demi menjaga kepercayaan publik serta tata kelola pengadaan yang bersih.',
        'Acting honestly, transparently, and avoiding conflicts of interest to uphold public trust and clean procurement governance.'
      ),
    },
    {
      src: '/tentang/profesionalisme.jpg',
      alt: trans('Profesionalisme Pengadaan UKPBJ Kemnaker RI', 'Professionalism in UKPBJ Kemnaker RI Procurement'),
      badge: trans('Profesionalisme', 'Professionalism'),
      title: trans('Profesionalisme Berstandar Nasional', 'National-Standard Professionalism'),
      desc: trans(
        'Menjalankan tugas dengan kompetensi tinggi, ketepatan prosedur, dan kepatuhan penuh terhadap peraturan perundang-undangan pengadaan.',
        'Executing duties with high competence, procedural precision, and full compliance with procurement laws and regulations.'
      ),
    },
    {
      src: '/tentang/kolaboratif.jpg',
      alt: trans('Kolaboratif Tim & Pemangku Kepentingan UKPBJ Kemnaker RI', 'Stakeholder Collaboration at UKPBJ Kemnaker RI'),
      badge: trans('Kolaboratif', 'Collaborative'),
      title: trans('Kolaboratif Membangun Sinergi Pengadaan', 'Collaborative Procurement Synergy'),
      desc: trans(
        'Membangun kerja sama yang terbuka, responsif, dan harmonis bersama seluruh satuan kerja, penyedia, serta pemangku kepentingan.',
        'Building open, responsive, and harmonious cooperation with all work units, vendors, and procurement stakeholders.'
      ),
    },
    {
      src: '/tentang/inovatif.jpg',
      alt: trans('Inovasi Digital e-Procurement UKPBJ Kemnaker RI', 'Digital e-Procurement Innovation at UKPBJ Kemnaker RI'),
      badge: trans('Inovatif', 'Innovative'),
      title: trans('Inovatif Mendorong Transformasi Digital', 'Innovative Digital Transformation'),
      desc: trans(
        'Terus mengembangkan sistem dan metode e-Procurement berbasis data untuk mewujudkan proses pengadaan yang cepat, efektif, dan efisien.',
        'Continuously advancing data-driven e-Procurement systems and methods to achieve fast, effective, and efficient procurement.'
      ),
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
        {/* 1. FULL-BLEED 4-PHOTO ROTATING HERO SECTION */}
        <section className="relative w-full min-h-[85svh] sm:min-h-[100svh] pt-24 sm:pt-28 pb-6 sm:pb-8 flex flex-col justify-end overflow-hidden bg-[#041424] text-white">
          {/* Full-Screen Rotating Photos (Parallax Depth Slide every 10s) */}
          <AnimatePresence initial={false}>
            <motion.div
              key={activePhoto}
              initial={{ x: '100%', scale: 1.04, opacity: 1, zIndex: 2 }}
              animate={{ x: '0%', scale: 1, opacity: 1, zIndex: 2 }}
              exit={{ x: '-22%', scale: 0.95, opacity: 0.4, zIndex: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 will-change-transform shadow-[-24px_0_48px_rgba(4,20,36,0.55)]"
            >
              <Image
                src={heroPhotos[activePhoto].src}
                alt={heroPhotos[activePhoto].alt}
                fill
                priority
                quality={100}
                sizes="100vw"
                unoptimized
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Top Navbar Readability Gradient + Left & Bottom Readability Gradients */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#041424]/60 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041424]/85 via-[#041424]/40 via-55% to-transparent z-10" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041424]/90 via-[#041424]/30 via-40% to-transparent z-10" />

          <div className="w-full mx-auto px-5 sm:px-8 lg:px-10 max-w-[1440px] relative z-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              {/* Left: Dynamic Value Text & Cardless Metrics */}
              <div className="max-w-xl lg:max-w-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`hero-copy-${activePhoto}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -36, filter: 'blur(4px)', transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
                  >
                    <motion.h1
                      initial={{ opacity: 0, x: 48, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                      className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-white tracking-tight leading-[1.2] mb-2.5 sm:whitespace-nowrap"
                    >
                      {heroPhotos[activePhoto].title}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, x: 36, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="text-slate-200/95 text-xs sm:text-sm leading-relaxed max-w-md"
                    >
                      {heroPhotos[activePhoto].desc}
                    </motion.p>
                  </motion.div>
                </AnimatePresence>

                {/* Cardless Key Metrics */}
                <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-3 gap-4 divide-x divide-white/20 max-w-sm">
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-white tabular-nums">44</p>
                    <p className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-0.5">
                      {trans('Satuan Kerja', 'Work Units')}
                    </p>
                  </div>
                  <div className="pl-4">
                    <p className="text-lg sm:text-xl font-extrabold text-white tabular-nums">100%</p>
                    <p className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-0.5">e-Procurement</p>
                  </div>
                  <div className="pl-4">
                    <p className="text-lg sm:text-xl font-extrabold text-[#38BDF8]">
                      {trans('Standar', 'National')}
                    </p>
                    <p className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-0.5">
                      {trans('Nasional', 'Standard')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Horizontal Text-Fill Loading Tabs (Center-to-Right) */}
              <div className="flex flex-wrap items-center lg:justify-end gap-6 sm:gap-9 lg:gap-12 self-start lg:self-end mb-2 sm:mb-3 lg:mb-4 lg:pr-20 shrink-0">
                {heroPhotos.map((photo, idx) => {
                  const isActive = idx === activePhoto;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      aria-label={`${trans('Tampilkan foto', 'Show photo')} ${idx + 1}: ${photo.badge}`}
                      className="relative text-xs sm:text-sm tracking-wide cursor-pointer whitespace-nowrap"
                    >
                      <span
                        className={
                          isActive
                            ? 'font-bold text-white'
                            : 'font-medium text-white/75 hover:text-white transition-colors'
                        }
                      >
                        {photo.badge}
                      </span>
                      {isActive && (
                        <motion.span
                          key={`text-progress-${activePhoto}`}
                          aria-hidden="true"
                          initial={{ clipPath: 'inset(0 100% 0 0)' }}
                          animate={{ clipPath: 'inset(0 0% 0 0)' }}
                          transition={{ duration: 10, ease: 'linear' }}
                          className="absolute inset-0 font-bold text-[#38BDF8] pointer-events-none select-none"
                        >
                          {photo.badge}
                        </motion.span>
                      )}
                    </button>
                  );
                })}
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
              <div className="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-8 border border-slate-200/80 shadow-lg shadow-blue-950/5">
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
