"use client"

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  BellRing, FileText, Calendar, Megaphone, 
  Newspaper, Laptop, Globe, MessageSquare, 
  BarChart2, Clock, ArrowRight, Package, Scale, RefreshCw, ExternalLink, MapPin, Phone
} from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useLanguage } from '@/contexts/LanguageContext';

// Helper function to parse dates accurately from news, agenda, packages, etc.
const parseItemDate = (dateStr?: string): Date | null => {
  if (!dateStr) return null;
  const cleaned = dateStr.trim();

  // 1. ISO format e.g. "2026-09-02T13:40:00.000Z" or "2026-09-02"
  if (/^\d{4}-\d{1,2}-\d{1,2}/.test(cleaned)) {
    const d = new Date(cleaned);
    if (!isNaN(d.getTime())) return d;
  }

  // 2. Format "DD/MM/YYYY" or "DD-MM-YYYY"
  if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/.test(cleaned)) {
    const parts = cleaned.split(/[\/\-]/);
    return new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
  }

  // 3. Textual Indonesian/English date e.g. "09 Sep 2026", "2 September 2026"
  const monthMap: Record<string, number> = {
    jan: 0, januari: 0, january: 0,
    feb: 1, februari: 1, february: 1,
    mar: 2, maret: 2, march: 2,
    apr: 3, april: 3,
    mei: 4, may: 4,
    jun: 5, juni: 5, june: 5,
    jul: 6, juli: 6, july: 6,
    agu: 7, ags: 7, agustus: 7, aug: 7, august: 7,
    sep: 8, september: 8,
    okt: 9, oktober: 9, oct: 9, october: 9,
    nov: 10, november: 10,
    des: 11, desember: 11, dec: 11, december: 11
  };

  const tokens = cleaned.split(/\s+/);
  if (tokens.length >= 3) {
    const day = parseInt(tokens[0], 10);
    const monthKey = tokens[1].toLowerCase().replace(/[^a-z]/g, '');
    const month = monthMap[monthKey] !== undefined ? monthMap[monthKey] : -1;
    const year = parseInt(tokens[2], 10);

    if (!isNaN(day) && month !== -1 && !isNaN(year)) {
      return new Date(year, month, day, 12, 0);
    }
  }

  const parsed = new Date(cleaned);
  return isNaN(parsed.getTime()) ? null : parsed;
};

export default function InformasiPage() {
  const { newsList, agendaList, regulasiList, packagesList, totalPackagesCount, lastUpdated, refreshFromSupabase } = useData();
  const { trans } = useLanguage();
  const [isMounted, setIsMounted] = React.useState(false);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [refreshSuccess, setRefreshSuccess] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setRefreshSuccess(false);
    try {
      await refreshFromSupabase();
      setRefreshSuccess(true);
      setTimeout(() => setRefreshSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to refresh data:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const publishedNews = newsList.filter(n => n.status === 'Published');

  // Format tanggal & jam terakhir diperbarui secara dinamis mengikuti timestamp CMS
  const lastUpdatedFormatted = React.useMemo(() => {
    if (!isMounted) {
      return {
        id: 'Terakhir diperbarui: Sinkronisasi data...',
        en: 'Last updated: Syncing data...'
      };
    }
    const targetDate = lastUpdated ? new Date(lastUpdated) : new Date();
    const validDate = isNaN(targetDate.getTime()) ? new Date() : targetDate;

    const indonesianMonths = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const englishMonths = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    const day = validDate.getDate();
    const monthId = indonesianMonths[validDate.getMonth()];
    const monthEn = englishMonths[validDate.getMonth()];
    const year = validDate.getFullYear();
    const hours = String(validDate.getHours()).padStart(2, '0');
    const minutes = String(validDate.getMinutes()).padStart(2, '0');

    return {
      id: `Terakhir diperbarui: ${day} ${monthId} ${year}, ${hours}:${minutes} WIB`,
      en: `Last updated: ${monthEn} ${day}, ${year}, ${hours}:${minutes} WIB`
    };
  }, [lastUpdated, isMounted]);
  
  const recentUpdates = React.useMemo(() => {
    const list: Array<{
      date: string;
      type: string;
      title: string;
      href?: string;
      icon: React.ReactNode;
      color: string;
      timestamp: number;
    }> = [];

    // Packages
    if (packagesList && packagesList.length > 0) {
      packagesList.forEach((pkg) => {
        const parsed = parseItemDate(pkg.deadline);
        const categoryLabel = pkg.category.toLowerCase().includes('tender')
          ? pkg.category.toUpperCase()
          : `TENDER ${pkg.category.toUpperCase()}`;

        list.push({
          date: pkg.deadline || trans('Tender Baru', 'New Tender'),
          type: categoryLabel,
          title: `${pkg.code}: ${pkg.title}`,
          href: '/#pengadaan',
          icon: <Package className="w-5 h-5 text-[#0B4EA2]" />,
          color: 'bg-sky-50 border-sky-200/80',
          timestamp: parsed ? parsed.getTime() : 0
        });
      });
    }

    // Published News
    publishedNews.forEach((news) => {
      const parsed = parseItemDate(news.date);
      list.push({
        date: news.date,
        type: news.category.toUpperCase(),
        title: news.title,
        href: `/berita/${news.id}`,
        icon: <Newspaper className="w-5 h-5 text-[#0284C7]" />,
        color: 'bg-blue-50 border-blue-200/80',
        timestamp: parsed ? parsed.getTime() : 0
      });
    });

    // Agenda
    if (agendaList && agendaList.length > 0) {
      agendaList.forEach((agenda) => {
        const parsed = parseItemDate(agenda.date);
        list.push({
          date: agenda.date,
          type: `AGENDA ${agenda.category.toUpperCase()}`,
          title: agenda.title,
          href: '/agenda',
          icon: <Calendar className="w-5 h-5 text-[#0B4EA2]" />,
          color: 'bg-sky-50 border-sky-200/80',
          timestamp: parsed ? parsed.getTime() : 0
        });
      });
    }

    // Regulasi
    if (regulasiList && regulasiList.length > 0) {
      regulasiList.forEach((reg) => {
        const parsed = parseItemDate(`01 Jan ${reg.tahun}`);
        list.push({
          date: trans(`Tahun ${reg.tahun}`, `Year ${reg.tahun}`),
          type: trans('REGULASI JDIH', 'JDIH REGULATION'),
          title: `${reg.nomor} - ${reg.tentang}`,
          href: '/informasi/peraturan',
          icon: <Scale className="w-5 h-5 text-[#0B2C5D]" />,
          color: 'bg-slate-100 border-slate-200/80',
          timestamp: parsed ? parsed.getTime() : 0
        });
      }); 
    }

    // Urutkan secara kronologis menurun: update terbaru selalu di paling atas
    return list.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);
  }, [packagesList, publishedNews, agendaList, regulasiList, trans]);

  const quickServices = [
    {
      name: trans('SPSE / LPSE Kemnaker', 'MoM SPSE / LPSE'),
      desc: trans('Portal Tender & Seleksi', 'Tender & Selection Portal'),
      href: 'https://spse.inaproc.id/lkpp',
      external: true,
      icon: <Laptop className="w-5 h-5 text-[#38BDF8]" />
    },
    {
      name: trans('SiRUP & Paket RUP', 'SiRUP & RUP Packages'),
      desc: trans('Daftar Rencana Pengadaan', 'Procurement Plan List'),
      href: '/informasi/pemilu',
      external: false,
      icon: <BarChart2 className="w-5 h-5 text-[#38BDF8]" />
    },
    {
      name: trans('e-Katalog v6 INAPROC', 'e-Catalogue v6 INAPROC'),
      desc: trans('Belanja Katalog Elektronik', 'Electronic Catalogue'),
      href: 'https://katalog.inaproc.id/',
      external: true,
      icon: <Globe className="w-5 h-5 text-[#38BDF8]" />
    },
    {
      name: trans('SOP & Alur Kerja', 'SOP & Workflows'),
      desc: trans('Pedoman Pelaksanaan PBJ', 'Procurement Guidelines'),
      href: '/informasi/sop',
      external: false,
      icon: <FileText className="w-5 h-5 text-[#38BDF8]" />
    },
    {
      name: trans('Regulasi & JDIH', 'Regulations & JDIH'),
      desc: trans('Dasar Hukum Pengadaan', 'Legal Basis & Rules'),
      href: '/informasi/peraturan',
      external: false,
      icon: <Scale className="w-5 h-5 text-[#38BDF8]" />
    },
    {
      name: trans('Helpdesk & Konsultasi', 'Helpdesk & Consultation'),
      desc: trans('Layanan Bantuan & Pengaduan', 'Support & Complaints'),
      href: '/layanan',
      external: false,
      icon: <MessageSquare className="w-5 h-5 text-[#38BDF8]" />
    },
  ];

  const summaryStats = [
    {
      label: trans('Regulasi', 'Regulations'),
      sub: trans('Dasar Hukum PBJ', 'Legal Basis'),
      value: regulasiList.length.toLocaleString('id-ID'),
      href: '/informasi/peraturan',
      icon: FileText,
    },
    {
      label: trans('Agenda', 'Events'),
      sub: trans('Jadwal Pengadaan', 'PBJ Schedule'),
      value: agendaList.length.toLocaleString('id-ID'),
      href: '/agenda',
      icon: Calendar,
    },
    {
      label: trans('Paket PBJ', 'Packages'),
      sub: trans('Paket Terdaftar', 'Listed Packages'),
      value: (totalPackagesCount || packagesList.length).toLocaleString('id-ID'),
      href: '/informasi/pemilu',
      icon: Megaphone,
    },
    {
      label: trans('Berita', 'News'),
      sub: trans('Publikasi Warta', 'Articles'),
      value: publishedNews.length.toLocaleString('id-ID'),
      href: '/berita',
      icon: Newspaper,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow">
        {/* 1. FULL-BLEED EDITORIAL HERO BANNER + CARDLESS STAT STRIP */}
        <section className="relative bg-gradient-to-br from-[#041424] via-[#07203B] to-[#0B2C5D] text-white overflow-hidden pt-28 sm:pt-32 pb-10 sm:pb-12">
          {/* Subtle Dot-Matrix & Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: 'radial-gradient(#38BDF8 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#0284C7]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#38BDF8]/10 blur-[110px]"
          />

          <div className="w-full mx-auto px-5 sm:px-8 lg:px-12 max-w-[1440px] relative z-10">
            <FadeIn direction="up">
              <div className="max-w-md sm:max-w-lg">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-1.5">
                  {trans('Publikasi & Pembaruan Resmi', 'Official Updates & Publications')}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-[1.15] mb-2">
                  {trans('UKPBJ Pusat Informasi', 'UKPBJ Information Center')}
                </h1>
                <p className="text-xs sm:text-[13px] text-slate-200/90 leading-relaxed max-w-md">
                  {trans(
                    'Pusat informasi terbaru Unit Kerja Pengadaan Barang/Jasa Kementerian Ketenagakerjaan RI — memantau pembaruan tender, regulasi, agenda, dan akses layanan dalam satu alur terpadu.',
                    'Latest official updates from the Procurement Division of the Ministry of Manpower RI — tracking tender notices, regulations, schedules, and services in one unified stream.'
                  )}
                </p>
              </div>
            </FadeIn>

            {/* Cardless Horizontal Summary Strip */}
            <FadeIn direction="up" delay={0.1}>
              <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-y-5 lg:gap-y-0 lg:divide-x divide-white/15">
                {summaryStats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <Link
                      key={idx}
                      href={stat.href}
                      className={`group flex items-center justify-between gap-3 ${idx > 0 ? 'lg:pl-7' : ''} lg:pr-7 transition-colors`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-slate-300 group-hover:text-[#38BDF8] transition-colors mb-1">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="text-[11px] font-bold uppercase tracking-[0.14em] truncate">
                            {stat.label}
                          </span>
                        </div>
                        <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">
                          {stat.value}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">{stat.sub}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#38BDF8] group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 2. PEMBARUAN TERKINI — OPEN EDITORIAL LIST + INLINE SYNC */}
        <section className="relative py-14 sm:py-20 bg-gradient-to-b from-white via-sky-50/45 to-blue-50/75 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(#0B4EA2 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <BellRing className="w-4 h-4 text-[#0284C7]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0284C7]">
                      {trans('Apa Yang Baru?', "What's New?")}
                    </span>
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-[#0284C7]/10 text-[#0B4EA2] border border-[#0284C7]/20">
                      {recentUpdates.length}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5D] tracking-tight">
                    {trans('Pembaruan Terkini', 'Latest Updates')}
                  </h2>
                </div>

                {/* Inline Live Sync Status & Refresh Action (No Separate Card) */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <div className="text-left md:text-right">
                    <p
                      className="text-xs font-semibold text-[#0B2C5D] leading-snug"
                      suppressHydrationWarning
                    >
                      {trans(lastUpdatedFormatted.id, lastUpdatedFormatted.en)}
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center md:justify-end gap-1.5 mt-0.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          refreshSuccess ? 'bg-[#0284C7] animate-ping' : 'bg-[#0284C7] animate-pulse'
                        }`}
                      />
                      <span>
                        {refreshSuccess
                          ? trans('Data berhasil disinkronkan!', 'Data successfully synchronized!')
                          : trans('Tersambung ke server Supabase UKPBJ', 'Connected to UKPBJ Supabase server')}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    title={trans('Segarkan dan sinkronkan data terbaru dari server', 'Refresh and sync latest data from server')}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs hover:shadow-md active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer group ${
                      refreshSuccess
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-gradient-to-r from-[#0B4EA2] to-[#0284C7] hover:from-[#0B2C5D] hover:to-[#0B4EA2] text-white'
                    }`}
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${
                        isRefreshing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'
                      }`}
                    />
                    <span>
                      {isRefreshing
                        ? trans('Menyinkronkan...', 'Syncing...')
                        : refreshSuccess
                        ? trans('Tersinkron!', 'Synced!')
                        : trans('Segarkan Data', 'Refresh Data')}
                    </span>
                  </button>
                </div>
              </div>
            </FadeIn>

            {/* Open Hairline-Divided Feed */}
            <FadeIn direction="up" delay={0.08}>
              <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                {recentUpdates.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href || '/berita'}
                    className="group flex items-center justify-between gap-4 py-4 sm:py-5 px-2 sm:px-3 hover:bg-white/80 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${item.color}`}
                      >
                        {item.icon}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7]">
                            {item.type}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-slate-300" />
                          <span className="text-[11px] font-medium text-slate-500">
                            {item.date}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-bold text-[#0B2C5D] group-hover:text-[#0284C7] transition-colors truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-50 text-[#0B4EA2] border border-sky-200/80 group-hover:bg-[#0B4EA2] group-hover:text-white group-hover:border-[#0B4EA2] transition-colors">
                        {trans('Baru', 'New')}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  href="/informasi/pembaruan"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0B4EA2] hover:text-[#0284C7] transition-colors group"
                >
                  <span>{trans('Lihat Semua Pembaruan', 'View All Updates')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 3. AKSES CEPAT LAYANAN PBJ — DEEP NAVY HAIRLINE GRID */}
        <section className="py-14 sm:py-20 bg-[#041424] text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                    {trans('Ekosistem Digital', 'Digital Ecosystem')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {trans('Akses Cepat Layanan PBJ', 'Quick PBJ Service Access')}
                  </h2>
                </div>

                <Link
                  href="/layanan"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white/85 hover:text-[#38BDF8] transition-colors group shrink-0"
                >
                  <span>{trans('Semua Layanan', 'All Services')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.08}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
                {quickServices.map((service, idx) => {
                  const inner = (
                    <div className="h-full p-5 sm:p-6 bg-[#041424] hover:bg-[#07203B] transition-colors flex items-start justify-between gap-4 group">
                      <div className="flex items-start gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#38BDF8]/40 transition-colors">
                          {service.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                            {service.name}
                          </p>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {service.desc}
                          </p>
                        </div>
                      </div>

                      {service.external ? (
                        <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-[#38BDF8] shrink-0 mt-1 transition-colors" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#38BDF8] group-hover:translate-x-1 shrink-0 mt-1 transition-all" />
                      )}
                    </div>
                  );

                  return service.external ? (
                    <a
                      key={idx}
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link key={idx} href={service.href} className="block">
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 4. CARDLESS HELPDESK & JAM LAYANAN STRIP */}
        <section className="py-10 sm:py-12 bg-gradient-to-r from-sky-50/70 via-white to-blue-50/70 border-t border-slate-200/80">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-100/80 text-[#0B4EA2] border border-sky-200/80 shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0B2C5D] tracking-tight">
                      {trans('Jam Layanan & Helpdesk UKPBJ', 'UKPBJ Service Hours & Helpdesk')}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {trans('Konsultasi & Pengaduan Pengadaan', 'Procurement Consultation & Support')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-7 text-xs text-slate-600 sm:border-l sm:border-slate-200 sm:pl-7">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B2C5D]">
                        {trans('Senin – Kamis: 08.00 – 16.00 WIB', 'Mon – Thu: 08:00 – 16:00 WIB')}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {trans('Jumat: 08.00 – 16.30 WIB', 'Friday: 08:00 – 16:30 WIB')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0B2C5D]">
                        {trans('Gedung B Lt. 3, Kemnaker RI', 'Building B 3rd Fl, Kemnaker RI')}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Jl. Jend. Gatot Subroto Kav. 51, Jakarta
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/layanan"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0B4EA2] to-[#0284C7] hover:from-[#0B2C5D] hover:to-[#0B4EA2] text-white text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow-md shrink-0 group"
              >
                <span>{trans('Hubungi Helpdesk', 'Contact Helpdesk')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

