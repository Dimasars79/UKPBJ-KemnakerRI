"use client"

import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Users, ArrowRight, ShieldCheck, ShoppingCart, 
  BookOpen, Scale, TrendingUp, Calendar, Globe, FileText,
  Clock, MapPin, Building2, ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/home/HeroSection';
import { FaqSection } from '@/components/home/FaqSection';
import { BeritaSection } from '@/components/home/BeritaSection';
import { FadeIn } from '@/components/animations/FadeIn';
import { RollingOdometerNumber } from '@/components/animations/RollingOdometerNumber';
import { useData } from '@/contexts/DataContext';

import { parseAgendaDateObject, parseAgendaDate, isAgendaExpired } from '@/lib/agendaUtils';
import { INAPROC_TOTAL_PAGU, INAPROC_TOTAL_PACKAGES } from '@/lib/inaprocData';

export default function Home() {
  const { t, trans } = useLanguage();
  const { agendaList } = useData();
  const [isCtaHovered, setIsCtaHovered] = React.useState(false);
  const [isProfileLinkHovered, setIsProfileLinkHovered] = React.useState(false);

  // Dynamically sort and find the closest upcoming agenda (Jadwal Terdekat)
  const sortedUpcomingAgendas = React.useMemo(() => {
    const activeAgendas = agendaList.filter(
      (a) => a.status !== 'Dibatalkan' && !isAgendaExpired(a)
    );

    const withParsed = activeAgendas.map((item) => {
      const d = parseAgendaDateObject(item.date);
      return {
        ...item,
        parsedTime: d ? d.getTime() : Number.MAX_SAFE_INTEGER
      };
    });

    // Sort ascending chronologically (closest upcoming date first)
    return withParsed.sort((a, b) => a.parsedTime - b.parsedTime);
  }, [agendaList]);

  // Pick the closest upcoming active agenda
  const latestAgenda = sortedUpcomingAgendas[0] || null;
  const nextAgendas = sortedUpcomingAgendas.slice(1, 3);

  // Format parsed date details for Digital Event Pass fallback
  const parsedDateInfo = React.useMemo(() => {
    if (!latestAgenda?.date) return null;
    return parseAgendaDate(latestAgenda.date);
  }, [latestAgenda]);

  const monthNamesID = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  const agendaDayStr = parsedDateInfo ? String(parsedDateInfo.day).padStart(2, '0') : '26';
  const agendaMonthStr = parsedDateInfo && parsedDateInfo.month >= 0 ? monthNamesID[parsedDateInfo.month] : 'OKT';
  const agendaYearStr = parsedDateInfo ? String(parsedDateInfo.year) : '2026';

  return (
    <>
      <Header />
      
      <main className="flex-grow overflow-hidden">
        {/* 1. Full-Bleed Corporate Hero Section (PETRONAS/Pertamina Editorial Style) */}
        <HeroSection />

        {/* Continuous Soft White-to-Blue-to-White Gradient Wrapper (#nilai-utama + #profil) */}
        <div
          className="relative"
          style={{
            background:
              'linear-gradient(to bottom, #ffffff 0%, #dbeafe 20%, #93c5fd 52%, #bfdbfe 78%, #ffffff 100%)',
          }}
        >
        {/* 2. Core Governance Pillars (Clean Editorial Strip) */}
        <section className="py-12 sm:py-16 lg:py-20 bg-transparent" id="nilai-utama">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <FadeIn direction="up" className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary-navy tracking-tight leading-tight">
                  {trans('Tata Kelola Pengadaan Berstandar Nasional', 'National-Standard Procurement Governance')}
                </h2>
              </FadeIn>
              <FadeIn direction="up" delay={0.1}>
                <Link
                  href="/tentang"
                  onMouseEnter={() => setIsProfileLinkHovered(true)}
                  onMouseLeave={() => setIsProfileLinkHovered(false)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary-navy transition-colors py-1 group"
                >
                  <motion.span
                    className="inline-block"
                    style={
                      isProfileLinkHovered
                        ? {
                            backgroundImage:
                              'linear-gradient(90deg, #0A2647 0%, #0A2647 32%, #2563EB 46%, #0EA5E9 52%, #2563EB 58%, #0A2647 72%, #0A2647 100%)',
                            backgroundSize: '250% 100%',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                          }
                        : undefined
                    }
                    animate={
                      isProfileLinkHovered
                        ? { backgroundPosition: ['100% 0%', '0% 0%'] }
                        : { backgroundPosition: '100% 0%' }
                    }
                    transition={
                      isProfileLinkHovered
                        ? { duration: 1.1, repeat: Infinity, ease: 'linear' }
                        : { duration: 0.2 }
                    }
                  >
                    {trans('Pelajari Profil UKPBJ', 'Learn About UKPBJ')}
                  </motion.span>
                  <ArrowRight className="w-4 h-4 text-primary-navy group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all" />
                </Link>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  href: '/informasi/pemilu',
                  image: '/pillars/transparan.jpg',
                  icon: FileText,
                  title: trans('Transparan', 'Transparent'),
                  desc: trans('Informasi pengadaan terbuka dan dapat diakses publik secara real-time.', 'Open procurement information accessible to the public in real time.')
                },
                {
                  href: '/tentang',
                  image: '/pillars/profesional.jpg',
                  icon: Users,
                  title: trans('Profesional', 'Professional'),
                  desc: trans('Dikelola oleh SDM pengadaan bersertifikat, kompeten, dan berdedikasi.', 'Managed by certified, competent, and dedicated procurement personnel.')
                },
                {
                  href: '/monitoring',
                  image: '/pillars/akuntabel.jpg',
                  icon: TrendingUp,
                  title: trans('Akuntabel', 'Accountable'),
                  desc: trans('Setiap tahapan pengadaan tercatat dan dapat dipertanggungjawabkan.', 'Every procurement stage is recorded and fully accountable.')
                },
                {
                  href: '/tentang#visi-misi',
                  image: '/pillars/berintegritas.jpg',
                  icon: ShieldCheck,
                  title: trans('Berintegritas', 'High Integrity'),
                  desc: trans('Menjunjung tinggi etika, objektivitas, serta persaingan usaha yang sehat.', 'Upholding ethics, objectivity, and fair business competition.')
                }
              ].map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={
                      idx === 0
                        ? { opacity: 0, x: -48, filter: 'blur(14px)' }
                        : { opacity: 0, x: -48 }
                    }
                    whileInView={
                      idx === 0
                        ? { opacity: 1, x: 0, filter: 'blur(0px)' }
                        : { opacity: 1, x: 0 }
                    }
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: idx === 0 ? 0.65 : 0.55,
                      delay: idx * 0.12,
                      ease: 'easeOut',
                    }}
                  >
                    <Link
                      href={pillar.href}
                      className="group relative aspect-[3/4] min-h-[400px] lg:min-h-[440px] w-full rounded-2xl overflow-hidden bg-[#041424] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-end"
                    >
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/90 via-[#041424]/25 via-30% to-transparent group-hover:from-[#041424]/95 group-hover:via-[#041424]/70 group-hover:via-55% transition-all duration-500" />

                    <div className="relative z-10 p-6 flex flex-col justify-end">
                      <div className="transform transition-transform duration-300 ease-out group-hover:-translate-y-1">
                        <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white group-hover:bg-slate-300 group-hover:border-slate-300 group-hover:text-slate-900 flex items-center justify-center mb-3.5 transition-colors duration-300">
                          <Icon className="w-4.5 h-4.5" />
                        </div>

                        <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-slate-200 transition-colors duration-300">
                          {pillar.title}
                        </h3>
                      </div>

                      <div className="grid grid-rows-[0fr] opacity-0 translate-y-3 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                        <div className="overflow-hidden">
                          <p className="text-slate-200/90 text-xs sm:text-sm leading-relaxed pt-2.5">
                            {pillar.desc}
                          </p>

                          <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-slate-300">
                            <span>{trans('Selengkapnya', 'Learn More')}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Editorial Spotlight & Ekosistem Layanan */}
        <section className="py-16 sm:py-24 bg-transparent relative overflow-hidden" id="profil">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left: Editorial Photo Showcase */}
              <FadeIn direction="right" className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-white/80 aspect-[16/11] bg-slate-50 group">
                  <motion.div
                    initial={{ opacity: 0, filter: 'blur(18px)', scale: 1.07 }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src="/layanan-digital-ukpbj.jpg"
                      alt="Ruang Layanan Digital dan Monitoring Pengadaan UKPBJ Kemnaker RI"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </motion.div>
                </div>
              </FadeIn>

              {/* Right: Narrative & Clean Directional Service Rows */}
              <FadeIn direction="left" className="lg:col-span-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#041424] tracking-tight mb-4 leading-snug">
                  {trans('Transformasi Digital Layanan Pengadaan Kemnaker', 'Digital Transformation of Kemnaker Procurement Services')}
                </h2>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-7">
                  {t('home.about_desc')}
                </p>

                <div className="border-t border-blue-900/15 divide-y divide-blue-900/15">
                  {[
                    {
                      icon: ShoppingCart,
                      title: trans('Eksekusi Pengadaan & Tender', 'Procurement Execution & Tenders'),
                      sub: trans('Proses pemilihan penyedia yang cepat, adil, dan transparan', 'Fast, fair, and transparent vendor selection'),
                      href: '/layanan'
                    },
                    {
                      icon: BookOpen,
                      title: trans('Pembinaan SDM & Sertifikasi PPK', 'HR Development & PPK Certification'),
                      sub: trans('Peningkatan kompetensi pengelola pengadaan barang/jasa', 'Enhancing procurement officer competency'),
                      href: '/tentang'
                    },
                    {
                      icon: Scale,
                      title: trans('Advokasi & Konsultasi Hukum PBJ', 'Procurement Legal Advocacy & Consultation'),
                      sub: trans('Pendampingan kontrak dan penyelesaian kendala pengadaan', 'Contract guidance and dispute resolution'),
                      href: '/informasi/peraturan'
                    },
                    {
                      icon: Globe,
                      title: trans('Monitoring Realisasi Anggaran RUP', 'RUP Budget Realization Monitoring'),
                      sub: trans('Pantau capaian kontrak 44 Satker secara terbuka', 'Track contract realization across 44 Satkers'),
                      href: '/monitoring'
                    }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.4, delay: idx * 0.08, ease: 'easeOut' }}
                      >
                        <Link
                          href={item.href}
                          className="relative py-3.5 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 group hover:bg-white/85 hover:shadow-sm transition-all duration-300 overflow-hidden"
                        >
                          {/* Animated Left Blue Accent Bar */}
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[#2563EB] scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300"
                          />

                          <div className="flex items-center gap-3.5 min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                            <div className="w-9 h-9 rounded-lg bg-white/90 border border-blue-200/80 text-[#041424] group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-300 shadow-2xs">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold text-[#041424] group-hover:text-[#1D4ED8] transition-colors truncate">
                                {item.title}
                              </h3>
                              <p className="text-xs text-slate-600 truncate">{item.sub}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#1D4ED8] group-hover:translate-x-1.5 transition-all duration-300 shrink-0" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
        </div>

        {/* 2.4 Satu Portal, Beragam Layanan (INAPROC-Inspired Role Cards with Real Photos) */}
        <section className="relative py-14 sm:py-20 bg-white overflow-x-hidden" id="ekosistem">
          {/* Full-Section Subtle Dot Matrix + Soft Blue Tint */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none bg-gradient-to-b from-white via-[#EFF6FF]/75 to-white"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(29, 78, 216, 0.14) 1.2px, transparent 1.2px)',
                backgroundSize: '24px 24px',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
              }}
            />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
            {(() => {
              const roleCards = [
                {
                  href: '/monitoring',
                  image: '/ekosistem/masyarakat.png',
                  pose2Image: '/ekosistem/masyarakat-pose2.png',
                  title: trans('Masyarakat', 'General Public'),
                  desc: trans(
                    'Lihat bagaimana anggaran negara digunakan dalam pengadaan barang/jasa pemerintah, dan pahami proses yang berjalan di baliknya.',
                    'See how public funds are utilized in government procurement and understand the transparent processes behind them.'
                  ),
                },
                {
                  href: '/layanan',
                  image: '/ekosistem/penyedia.png',
                  pose2Image: '/ekosistem/penyedia-pose2.png',
                  title: trans('Calon Penyedia', 'Prospective Vendors'),
                  desc: trans(
                    'Temukan peluang usaha, pahami tahapan pengadaan, dan ikuti proses dengan akses informasi yang sama bagi semua peserta.',
                    'Discover business opportunities, understand procurement stages, and participate with equal access to information.'
                  ),
                },
                {
                  href: '/informasi/peraturan',
                  image: '/ekosistem/instansi.png',
                  pose2Image: '/ekosistem/instansi-pose2.png',
                  title: trans('Instansi Pemerintah', 'Government Agencies'),
                  desc: trans(
                    'Temukan aplikasi, panduan, dan informasi regulasi yang mendukung setiap tahapan pengadaan di satuan kerja Anda.',
                    'Access applications, guidelines, and regulatory resources supporting every stage of procurement in your unit.'
                  ),
                },
                {
                  href: '/berita',
                  image: '/ekosistem/media.png',
                  pose2Image: '/ekosistem/media-pose2.png',
                  title: trans('Media dan Organisasi Masyarakat', 'Media & Civil Society'),
                  desc: trans(
                    'Akses data, statistik, dan informasi pengadaan untuk mendukung pemantauan, kajian, serta penyampaian informasi kepada publik.',
                    'Access procurement data, statistics, and updates to support oversight, research, and public reporting.'
                  ),
                },
              ];

              const renderRoleCard = (role: (typeof roleCards)[number], idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -72 : 72, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.floor(idx / 2) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={role.href}
                    className={`group flex flex-col ${
                      idx % 2 === 1 ? 'sm:flex-row-reverse' : 'sm:flex-row'
                    } items-center gap-5 p-3 sm:p-4 rounded-2xl hover:bg-slate-50/80 transition-colors duration-300 h-full`}
                  >
                    <div className="group-img relative w-36 sm:w-40 aspect-square shrink-0">
                      <Image
                        src={role.image}
                        alt={role.title}
                        fill
                        sizes="(max-width: 640px) 144px, 160px"
                        unoptimized
                        className="pose-frame-1 object-contain object-center transition-opacity duration-300"
                      />
                      <Image
                        src={role.pose2Image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(max-width: 640px) 144px, 160px"
                        unoptimized
                        className="pose-frame-2 object-contain object-center opacity-0 transition-opacity duration-300"
                      />
                    </div>
                    <div className={`min-w-0 flex-1 text-center ${idx % 2 === 1 ? 'sm:text-right' : 'sm:text-left'}`}>
                      <h3 className="text-base sm:text-lg font-extrabold text-primary-navy group-hover:text-[#1D4ED8] transition-colors mb-2">
                        {role.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {role.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );

              return (
                <>
                  {/* Top Row: Masyarakat & Calon Penyedia */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
                    {roleCards.slice(0, 2).map((role, i) => renderRoleCard(role, i))}
                  </div>

                  {/* Center Hub: Framed Header with Running Blue-Cyan Neon Border */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 26, filter: 'blur(10px)' }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="my-8 sm:my-10"
                  >
                    <div className="relative max-w-3xl mx-auto p-[2px] rounded-2xl overflow-hidden bg-slate-200/75 shadow-[0_10px_35px_rgba(37,99,235,0.12)]">
                      {/* Right-side Running Neon Beam: Bottom-Center -> Right -> Top-Center */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ clipPath: 'inset(0 0 0 50%)' }}
                      >
                        <motion.div
                          className="absolute left-1/2 top-1/2 w-[900px] h-[900px] -ml-[450px] -mt-[450px] will-change-transform"
                          style={{
                            background:
                              'conic-gradient(from 0deg, transparent 0deg, transparent 135deg, #1D4ED8 162deg, #38BDF8 180deg, #60A5FA 198deg, transparent 225deg, transparent 360deg)',
                          }}
                          animate={{ rotate: [0, -180], opacity: [0.35, 1, 1, 0.25] }}
                          transition={{
                            duration: 6.0,
                            times: [0, 0.12, 0.88, 1],
                            repeat: Infinity,
                            repeatDelay: 0.6,
                            ease: 'easeInOut',
                          }}
                        />
                      </div>

                      {/* Left-side Running Neon Beam: Bottom-Center -> Left -> Top-Center */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ clipPath: 'inset(0 50% 0 0)' }}
                      >
                        <motion.div
                          className="absolute left-1/2 top-1/2 w-[900px] h-[900px] -ml-[450px] -mt-[450px] will-change-transform"
                          style={{
                            background:
                              'conic-gradient(from 0deg, transparent 0deg, transparent 135deg, #60A5FA 162deg, #38BDF8 180deg, #1D4ED8 198deg, transparent 225deg, transparent 360deg)',
                          }}
                          animate={{ rotate: [0, 180], opacity: [0.35, 1, 1, 0.25] }}
                          transition={{
                            duration: 6.0,
                            times: [0, 0.12, 0.88, 1],
                            repeat: Infinity,
                            repeatDelay: 0.6,
                            ease: 'easeInOut',
                          }}
                        />
                      </div>

                      {/* Inner Clean White Surface */}
                      <div className="relative z-10 bg-white rounded-[14px] px-6 sm:px-10 py-6 sm:py-7 text-center">
                        <motion.h2
                          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          viewport={{ once: false, amount: 0.25 }}
                          transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-2.5 text-primary-navy"
                        >
                          {trans('Satu Portal, Beragam Layanan', 'One Portal, Diverse Services')}
                        </motion.h2>
                        <motion.p
                          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          viewport={{ once: false, amount: 0.25 }}
                          transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="text-slate-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
                        >
                          {trans(
                            'Setiap pemangku kepentingan memiliki kebutuhan informasi pengadaan yang berbeda. Jelajahi layanan UKPBJ Kemnaker sesuai peran Anda.',
                            'Every stakeholder has distinct procurement information needs. Explore UKPBJ Kemnaker services tailored to your role.'
                          )}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Bottom Row: Instansi Pemerintah & Media/Ormas */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
                    {roleCards.slice(2, 4).map((role, i) => renderRoleCard(role, i + 2))}
                  </div>

                  <style jsx global>{`
                    @keyframes poseHideShow {
                      0%, 100% {
                        opacity: 1;
                        transform: scale(1);
                      }
                      40%, 60% {
                        opacity: 0;
                        transform: scale(1.01);
                      }
                    }
                    @keyframes poseShowHide {
                      0%, 100% {
                        opacity: 0;
                        transform: scale(1);
                      }
                      40%, 60% {
                        opacity: 1;
                        transform: scale(1.015);
                      }
                    }
                    .group-img:hover .pose-frame-1 {
                      animation: poseHideShow 2.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
                    }
                    .group-img:hover .pose-frame-2 {
                      animation: poseShowHide 2.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
                    }
                  `}</style>
                </>
              );
            })()}
          </div>
        </section>

        {/* 2.5 Full-Bleed Editorial Feature Banner (Pengganti Dashboard) */}
        <section
          className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#0B2C5D] text-white"
          id="kinerja"
        >
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src="/lapangan-pengadaan.jpg"
              alt="Tim Pengawasan Lapangan UKPBJ Kementerian Ketenagakerjaan RI"
              fill
              sizes="100vw"
              unoptimized
              className="object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.06]"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B2C5D] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B2C5D]/70 via-[#154692]/25 via-45% to-transparent" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 py-16 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.05, ease: 'easeOut' }}
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white mb-4"
              >
                {trans(
                  'Mengawal Kualitas Pengadaan dari Perencanaan hingga Realisasi',
                  'Safeguarding Procurement Quality from Planning to Delivery'
                )}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
                className="text-sm sm:text-base text-slate-200/90 leading-relaxed mb-7"
              >
                {trans(
                  'Setiap paket pekerjaan dan pengadaan barang/jasa diawasi secara ketat oleh tim profesional UKPBJ Kementerian Ketenagakerjaan RI untuk memastikan ketepatan mutu, waktu, dan akuntabilitas anggaran.',
                  'Every procurement package is closely overseen by UKPBJ professionals to ensure quality, timeliness, and budget accountability.'
                )}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
              >
                <Link
                  href="/monitoring"
                  onMouseEnter={() => setIsCtaHovered(true)}
                  onMouseLeave={() => setIsCtaHovered(false)}
                  className={`relative inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-lg shadow-blue-950/30 border overflow-hidden transition-colors duration-300 ${
                    isCtaHovered
                      ? 'text-[#041424] border-blue-200/90'
                      : 'bg-[#2563EB] text-white border-blue-400/40'
                  }`}
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 z-0 transition-opacity duration-300"
                    style={{
                      backgroundImage: 'linear-gradient(110deg, #60a5fa, #bae6fd, #ffffff, #93c5fd, #3b82f6)',
                      backgroundSize: '250% 100%',
                      opacity: isCtaHovered ? 1 : 0,
                    }}
                    animate={
                      isCtaHovered
                        ? { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                        : { backgroundPosition: '0% 50%' }
                    }
                    transition={
                      isCtaHovered
                        ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                  />
                  <span className="relative z-10">
                    {trans('Lihat Monitoring Pengadaan', 'View Procurement Monitoring')}
                  </span>
                  <motion.span
                    className="relative z-10 inline-flex items-center"
                    animate={isCtaHovered ? { x: [0, 6, 0] } : { x: 0 }}
                    transition={
                      isCtaHovered
                        ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2.6 Borderless / Cardless Editorial APBN Pagu & Realisasi Strip */}
        <section
          className="bg-gradient-to-b from-[#0B2C5D] to-[#061A38] text-white py-10 sm:py-12 border-t border-white/10"
          id="pagu-apbn"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-7"
            >
              {/* Top Row: Big Editorial Budget Figure (Left) + 3 Divider-Separated KPIs (Right) */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{trans('Alokasi Pagu Induk APBN', 'Main APBN Budget Allocation')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mb-1">
                    {trans('Nilai pagu belanja keseluruhan:', 'Total overall procurement budget:')}
                  </p>
                  <div className="text-2xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white tabular-nums leading-none">
                    <RollingOdometerNumber
                      value={`Rp ${INAPROC_TOTAL_PAGU.toLocaleString('id-ID')}`}
                      duration={1800}
                      delay={150}
                      replayOnScroll
                    />
                  </div>
                </div>

                {/* Borderless Metrics with Hairline Vertical Dividers */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 lg:gap-10 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10 lg:divide-x lg:divide-white/15">
                  <div className="lg:pl-8 first:lg:pl-0">
                    <div className="text-[11px] sm:text-xs text-slate-300 mb-1">
                      {trans('Jumlah Paket', 'Total Packages')}
                    </div>
                    <div className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white tabular-nums">
                      <RollingOdometerNumber
                        value={INAPROC_TOTAL_PACKAGES.toLocaleString('id-ID')}
                        duration={1400}
                        delay={2100}
                        replayOnScroll
                      />
                      <span className="text-xs sm:text-sm font-semibold text-[#38BDF8] ml-1.5">
                        {trans('paket', 'pkgs')}
                      </span>
                    </div>
                  </div>

                  <div className="lg:pl-8">
                    <div className="text-[11px] sm:text-xs text-slate-300 mb-1">
                      {trans('Capaian Pagu', 'Budget Realization')}
                    </div>
                    <div className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#38BDF8] tabular-nums">
                      <RollingOdometerNumber
                        value="48,00%"
                        duration={1300}
                        delay={3500}
                        replayOnScroll
                      />
                    </div>
                  </div>

                  <div className="lg:pl-8">
                    <div className="text-[11px] sm:text-xs text-slate-300 mb-1">
                      {trans('Sisa Pagu', 'Remaining')}
                    </div>
                    <div className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-slate-400 tabular-nums">
                      <RollingOdometerNumber
                        value="52,00%"
                        duration={1300}
                        delay={4800}
                        replayOnScroll
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Slim Progress Line (No Card Box) */}
              <div className="pt-5 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2.5">
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <span className="inline-flex items-center gap-2 font-semibold text-sky-200">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8]" />
                      {trans('Realisasi:', 'Realized:')} <strong className="text-white tabular-nums">48,00%</strong>
                    </span>
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-slate-400/70" />
                      {trans('Sisa Pagu:', 'Remaining:')} <strong className="text-slate-100 tabular-nums">52,00%</strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                    <span>
                      {trans('Target TW3:', 'Q3 Target:')}{' '}
                      <strong className="text-sky-300 font-semibold tabular-nums">80,00%</strong>
                    </span>
                    <span>
                      {trans('Deviasi:', 'Deviation:')}{' '}
                      <strong className="text-slate-200 font-semibold tabular-nums">-32,00%</strong>
                    </span>
                  </div>
                </div>

                {/* Formal Blue + Gray Capsule Track (GPU-composited transform only) */}
                <div className="relative h-2 w-full rounded-full bg-slate-500/45 overflow-hidden flex">
                  <motion.div
                    className="h-full rounded-l-full overflow-hidden will-change-transform"
                    style={{ width: '48%', transformOrigin: 'left' }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false, amount: 0.35 }}
                    transition={{ duration: 1.4, delay: 3.5, ease: [0.25, 0.85, 0.35, 1] }}
                  >
                    <motion.div
                      className="h-full w-[200%] will-change-transform"
                      style={{
                        backgroundImage:
                          'linear-gradient(90deg, #1D4ED8 0%, #38BDF8 25%, #1D4ED8 50%, #38BDF8 75%, #1D4ED8 100%)',
                      }}
                      animate={{ x: ['-50%', '0%'] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                  {/* Target TW3 Marker (80%) */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                    style={{ left: '80%' }}
                    title="Target TW3: 80,00%"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. Pusat Bantuan & FAQ (Menggantikan Pedoman SOP) */}
        <FaqSection />

        {/* 4. Berita & Pengumuman Carousel */}
        <BeritaSection />

        {/* 5. Agenda & Poster Kegiatan */}
        <section className="py-10 sm:py-14 md:py-16 bg-[#041424] text-white relative overflow-hidden" id="agenda">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
            {latestAgenda?.imageUrl ? (
              /* ==============================================================
                 TAMPILAN 1: JIKA ADA POSTER GAMBAR DARI CMS (2 Kolom Kiri & Kanan)
                 ============================================================== */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <FadeIn direction="right">
                  <div className="inline-flex items-center space-x-2 bg-white/10 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-accent-gold font-medium text-xs sm:text-sm mb-4 sm:mb-6">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>{t('home.agenda_title')}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-3 sm:mb-6 leading-tight">
                    {latestAgenda ? latestAgenda.title : t('home.agenda_subtitle')}
                  </h2>
                  <p className="text-sm sm:text-lg text-slate-300 mb-6 sm:mb-8 leading-relaxed">
                    {latestAgenda?.description || t('home.agenda_desc')}
                  </p>

                  {/* 2 Quick Info Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 mb-6 sm:mb-8">
                    <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl bg-white/10 border border-white/10">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/20 text-accent-gold flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-accent-gold" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm text-white truncate">{latestAgenda ? latestAgenda.date : 'Sabtu, 26 Oktober 2026'}</h4>
                        <p className="text-[11px] text-slate-300 truncate">{latestAgenda ? latestAgenda.time : '08:30 - 16:30 WIB'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl bg-white/10 border border-white/10">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/20 text-accent-gold flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-accent-gold" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm text-white truncate">{latestAgenda ? latestAgenda.location : 'Auditorium Utama'}</h4>
                        <p className="text-[11px] text-slate-300 truncate">{latestAgenda ? latestAgenda.organizer : 'Gedung LKPP / Kemnaker'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <Link href="/agenda" className="w-full sm:w-auto inline-flex justify-center items-center bg-accent-gold hover:bg-yellow-500 text-primary-navy font-bold py-3 px-6 sm:px-8 rounded-xl transition-all shadow-lg hover:scale-102 text-xs sm:text-sm">
                      <span>{t('home.agenda_btn')}</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>

                  {nextAgendas && nextAgendas.length > 0 && (
                    <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10">
                      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-400 font-bold mb-2.5 sm:mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
                        Jadwal Kegiatan Berikutnya:
                      </p>
                      <div className="flex flex-col gap-2">
                        {nextAgendas.map((nextAg) => (
                          <Link
                            key={nextAg.id}
                            href="/agenda"
                            className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-xs group"
                          >
                            <span className="font-semibold text-slate-200 group-hover:text-accent-gold transition-colors truncate max-w-[200px] sm:max-w-xs">
                              {nextAg.title}
                            </span>
                            <span className="text-[11px] text-accent-gold shrink-0 font-bold ml-2">
                              {nextAg.date} &rarr;
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </FadeIn>

                <FadeIn direction="left" delay={0.2} className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 group max-w-lg mx-auto w-full bg-slate-900 flex items-center justify-center p-3 sm:p-4">
                  {/* Background ambient lighting */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-gold/15 via-primary-blue/20 to-cyan-500/10 opacity-70 pointer-events-none" />

                  <div className="relative w-full flex items-center justify-center overflow-hidden rounded-2xl bg-slate-950/60 border border-white/10">
                    <Image 
                      src={latestAgenda.imageUrl} 
                      alt={latestAgenda?.title || "Poster Kegiatan Pengadaan Barang dan Jasa Kemnaker"} 
                      width={800} 
                      height={1000} 
                      loading="lazy"
                      sizes="(max-width: 768px) 90vw, 500px"
                      className="w-full h-auto max-h-[300px] sm:max-h-[480px] object-contain transform group-hover:scale-[1.02] transition-transform duration-500 rounded-2xl drop-shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6 pointer-events-none">
                      <p className="text-white text-xs sm:text-sm font-medium">{t('home.agenda_hint')}</p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            ) : latestAgenda ? (
              <motion.div
                initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.35, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#0C2344] via-[#091C36] to-[#051122] border border-amber-400/30 hover:border-amber-400/60 p-4 sm:p-6 lg:p-7 shadow-xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(251,191,36,0.1)]"
              >
                {/* Background ambient radial glow dengan animasi breathing halus */}
                <motion.div 
                  animate={{ 
                    opacity: [0.2, 0.35, 0.2], 
                    scale: [1, 1.08, 1] 
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute -top-20 -right-20 w-72 h-72 pointer-events-none rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.2) 0%, transparent 70%)' }}
                />
                
                {/* Watermark Shield dengan efek rotasi mikro */}
                <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.06] pointer-events-none text-white select-none transition-opacity duration-700">
                  <ShieldCheck className="w-64 h-64 group-hover:scale-105 group-hover:rotate-2 transition-transform duration-700 ease-out" />
                </div>

                {/* Top Bar: Agenda Pill + Kategori & Status Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-white/10 relative z-10">
                  <div className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/15 px-3 py-1 rounded-full text-accent-gold font-semibold text-xs transition-colors duration-300">
                    <Calendar className="w-3.5 h-3.5 text-accent-gold" />
                    <span>{t('home.agenda_title')}</span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-2.5">
                    {latestAgenda?.category && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-accent-gold text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-xs">
                        {latestAgenda.category}
                      </span>
                    )}
                    <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] sm:text-xs font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{latestAgenda?.status || trans('Terjadwal', 'Scheduled')}</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Layout (Stamp Tanggal + Rincian Kegiatan + Tombol Aksi) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-center py-4 sm:py-5 relative z-10">
                  {/* Left: Kalender Tanggal Tegas & Menonjol (Interactive Ticket Pass) */}
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -1 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="lg:col-span-2 flex lg:flex-col items-center justify-center gap-3 lg:gap-1 bg-gradient-to-b from-[#14325E] to-[#0A1B33] border-2 border-amber-400/70 hover:border-amber-300 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center shadow-md shadow-black/40 hover:shadow-amber-500/20 transition-all duration-300 cursor-default select-none relative overflow-hidden group/ticket"
                  >
                    {/* Subtle light sweep reflection */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/ticket:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                    
                    <span className="text-[11px] sm:text-xs font-black text-amber-300 tracking-widest uppercase">
                      {agendaMonthStr}
                    </span>
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-none my-0.5 tracking-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]">
                      {agendaDayStr}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-slate-300 tracking-wider">
                      {agendaYearStr}
                    </span>
                  </motion.div>

                  {/* Center: Judul, Deskripsi & Info Waktu/Tempat/Penyelenggara */}
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <h2 className="text-base sm:text-xl lg:text-2xl font-extrabold text-white mb-1.5 sm:mb-2 leading-snug group-hover:text-amber-100 transition-colors duration-300">
                      {latestAgenda ? latestAgenda.title : t('home.agenda_subtitle')}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mb-3 sm:mb-3.5 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {latestAgenda?.description || t('home.agenda_desc')}
                    </p>

                    {/* Unified Glassmorphism Info Bar dengan Mikro-Hover */}
                    <div className="flex flex-col sm:inline-flex sm:flex-row items-stretch sm:items-center rounded-2xl sm:rounded-full bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/30 text-[11px] sm:text-xs text-slate-300 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-white/10 w-full sm:w-fit max-w-full shadow-inner transition-colors duration-300 overflow-hidden">
                      <div className="flex items-center gap-2.5 px-3.5 sm:pl-3.5 sm:pr-3 py-2 sm:py-1.5 shrink-0 group/info">
                        <div className="w-5 h-5 rounded-md bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
                          <Clock className="w-3 h-3 text-accent-gold group-hover/info:scale-110 transition-transform duration-200" />
                        </div>
                        <span className="font-medium text-slate-200 whitespace-nowrap">{latestAgenda ? latestAgenda.time : '08:30 - 16:30 WIB'}</span>
                      </div>
                      <div className="flex items-center gap-2.5 px-3.5 sm:px-3 py-2 sm:py-1.5 min-w-0 group/info">
                        <div className="w-5 h-5 rounded-md bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
                          <MapPin className="w-3 h-3 text-accent-gold group-hover/info:scale-110 transition-transform duration-200" />
                        </div>
                        <span className="font-medium text-slate-200 truncate" title={latestAgenda ? latestAgenda.location : 'Auditorium Kemnaker'}>
                          {latestAgenda ? latestAgenda.location : 'Auditorium Kemnaker'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 px-3.5 sm:pl-3 sm:pr-5 py-2 sm:py-1.5 min-w-0 group/info">
                        <div className="w-5 h-5 rounded-md bg-amber-400/10 border border-amber-400/20 flex items-center justify-center shrink-0">
                          <Building2 className="w-3 h-3 text-accent-gold group-hover/info:scale-110 transition-transform duration-200" />
                        </div>
                        <span className="font-medium text-slate-200 truncate" title={latestAgenda ? latestAgenda.organizer : 'UKPBJ Kemnaker'}>
                          {latestAgenda ? latestAgenda.organizer : 'UKPBJ Kemnaker'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Tombol CTA & Zoom */}
                  <div className="lg:col-span-3 flex flex-col gap-2.5 justify-center lg:border-l lg:border-white/10 lg:pl-5">
                    <Link 
                      href="/agenda" 
                      className="group/btn relative overflow-hidden inline-flex justify-center items-center bg-gradient-to-r from-accent-gold via-yellow-400 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-primary-navy font-extrabold py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl transition-all duration-300 shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-102 text-xs sm:text-xs text-center"
                    >
                      {/* Shimmer sweep reflection on button */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
                      <span className="relative z-10">{t('home.agenda_btn')}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </Link>

                    {latestAgenda?.zoomUrl && (
                      <a 
                        href={latestAgenda.zoomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center items-center bg-blue-600 hover:bg-blue-500 hover:scale-102 text-white font-bold py-2 sm:py-2.5 px-4 sm:px-5 rounded-xl transition-all duration-300 text-xs sm:text-xs text-center shadow-sm shadow-blue-600/30"
                      >
                        <span>Ikuti via Zoom</span>
                        <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Bottom: Jadwal Kegiatan Berikutnya (Grid Kartu dengan Hover Lift) */}
                {nextAgendas && nextAgendas.length > 0 && (
                  <div className="pt-3 sm:pt-4 border-t border-white/10 relative z-10">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse" />
                      Jadwal Kegiatan Berikutnya:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                      {nextAgendas.map((nextAg) => (
                        <motion.div
                          key={nextAg.id}
                          whileHover={{ y: -1, x: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Link
                            href="/agenda"
                            className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 hover:shadow-md hover:shadow-black/20 transition-all duration-300 text-xs group/next h-full"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="font-semibold text-slate-200 group-hover/next:text-accent-gold transition-colors truncate text-[11px] sm:text-xs">
                                {nextAg.title}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-0.5 truncate flex items-center gap-1">
                                <MapPin className="w-2.5 h-2.5 text-slate-400" />
                                <span>{nextAg.location || 'Kemnaker RI'}</span>
                              </p>
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-accent-gold shrink-0 font-bold ml-1.5 flex items-center gap-1">
                              <span>{nextAg.date}</span>
                              <ArrowRight className="w-3 h-3 group-hover/next:translate-x-0.5 transition-transform duration-200" />
                            </span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              /* ==============================================================
                 TAMPILAN 3 (OPSI 3): COMPACT MINIMALIST BANNER SAAT AGENDA KOSONG
                 ============================================================== */
              <motion.div
                initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.35, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl sm:rounded-[20px] bg-gradient-to-r from-[#07192E] via-[#0B2D52] to-[#134A7E] border border-white/15 shadow-xl overflow-hidden"
              >
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5">
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    {/* Emblem Kemnaker */}
                    <div className="shrink-0 flex items-center justify-center">
                      <Image
                        src="/logo-kemnaker.png"
                        alt="Logo Kemnaker RI"
                        width={42}
                        height={42}
                        className="w-9 h-9 sm:w-10 sm:h-10 object-contain brightness-0 invert drop-shadow-sm"
                      />
                    </div>

                    {/* Vertical Divider */}
                    <div className="hidden sm:block h-9 w-px bg-white/20 shrink-0" />

                    {/* Text Content */}
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg md:text-xl font-black text-white tracking-tight leading-snug">
                        {trans('Belum Ada Agenda Kegiatan Mendatang', 'No Upcoming Activities Scheduled')}
                      </h3>
                      <p className="text-xs sm:text-sm text-blue-100/80 mt-0.5 leading-relaxed">
                        {trans(
                          'Jadwal bimbingan teknis, sosialisasi, dan kegiatan pengadaan UKPBJ Kemnaker RI akan diumumkan secara resmi di sini.',
                          'Official schedules for technical guidance, socialization, and UKPBJ Kemnaker RI procurement events will be announced here.'
                        )}
                      </p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="shrink-0">
                    <Link
                      href="/agenda"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#38BDF8] text-white hover:text-[#0B2C5D] font-extrabold text-xs sm:text-sm shadow-md shadow-black/25 hover:scale-[1.02] transition-all duration-200 whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{trans('Buka Kalender', 'Open Calendar')}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
