"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Search, User, Globe, Eye, ChevronDown, ChevronRight, 
  Bell, AlertTriangle, FileText, Package,
  Home, Briefcase, Calendar, Image as ImageIcon, BarChart3, 
  Building2, Scale, BookOpen, FileCheck, Award, ShieldCheck, 
  FileSpreadsheet, Vote, Target, ScrollText, HelpCircle,
  Newspaper, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { SearchPalette } from '@/components/ui/SearchPalette';
import { useData } from '@/contexts/DataContext';

export function Header() {
  const { newsList, agendaList, packagesList, regulasiList, sopList, siteSettings, isLoaded } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isA11yMenuOpen, setIsA11yMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isInfoDropdownOpen, setIsInfoDropdownOpen] = useState(false);
  const [isMobileInfoOpen, setIsMobileInfoOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [seenNotifIds, setSeenNotifIds] = useState<string[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const a11y = useAccessibility();

  useEffect(() => {
    setIsNavVisible(true);
    lastScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      ticking = false;
      const currentY = window.scrollY;
      const scrolled = currentY > 20;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      if (currentY <= 80) {
        setIsNavVisible(true);
        lastScrollYRef.current = currentY;
      } else if (currentY > lastScrollYRef.current + 10) {
        setIsNavVisible(false);
        lastScrollYRef.current = currentY;
      } else if (currentY < lastScrollYRef.current - 4) {
        setIsNavVisible(true);
        lastScrollYRef.current = currentY;
      }
    };

    const handleScroll = () => {
      if (typeof window === 'undefined' || ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loadSeen = () => {
        try {
          const saved = localStorage.getItem('ukpbj_public_seen_notif_ids');
          if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) setSeenNotifIds(parsed);
          }
        } catch (e) {
          console.warn(e);
        }
      };
      loadSeen();
      const onStorage = (ev: StorageEvent) => {
        if (ev.key === 'ukpbj_public_seen_notif_ids') loadSeen();
      };
      window.addEventListener('storage', onStorage);
      return () => window.removeEventListener('storage', onStorage);
    }
  }, []);

  // Helper to calculate numeric timestamp for sorting updates (strictly newest first)
  const getUpdateTimestamp = (updatedAt?: number, listIndex: number = 0): number => {
    if (updatedAt && typeof updatedAt === 'number' && !isNaN(updatedAt)) {
      return updatedAt;
    }
    // Deterministic fallback below real epoch ms so newest CMS updates always appear on top
    return Math.max(0, 100000 - listIndex * 100);
  };

  // Top Dynamic CMS Notifications: Sorted by Newest Update First
  const cmsNotifications = React.useMemo(() => {
    const list: Array<{
      id: string;
      category: string;
      title: string;
      desc: string;
      time: string;
      href: string;
      badgeClass: string;
      iconBg: string;
      iconColor: string;
      icon: React.ReactNode;
      timestamp: number;
    }> = [];

    // 1. Pengumuman Resmi (Banner Aktif)
    if (siteSettings?.announcementActive && siteSettings?.announcementBanner) {
      list.push({
        id: 'banner-announcement',
        category: 'Pengumuman Resmi',
        title: 'Pemberitahuan UKPBJ',
        desc: siteSettings.announcementBanner,
        time: 'Penting',
        href: '/informasi',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        icon: <AlertTriangle className="w-4 h-4" />,
        timestamp: getUpdateTimestamp(siteSettings.updatedAt, 0)
      });
    }

    // 2. Berita & Warta Terbit
    if (newsList && newsList.length > 0) {
      newsList
        .filter((n) => n.status === 'Published')
        .forEach((news, idx) => {
          list.push({
            id: `news-${news.id}`,
            category: news.category || 'Berita & Pengumuman',
            title: news.title,
            desc: news.excerpt || (news.content ? news.content.slice(0, 85) + '...' : ''),
            time: news.date || 'Terbaru',
            href: `/berita/${news.id}`,
            badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600',
            icon: <FileText className="w-4 h-4" />,
            timestamp: getUpdateTimestamp(news.updatedAt, idx)
          });
        });
    }

    // 3. Paket Pengadaan PBJ Terbaru (Tender, Seleksi, E-Purchasing)
    if (packagesList && packagesList.length > 0) {
      packagesList
        .forEach((pkg, idx) => {
          list.push({
            id: `pkg-${pkg.id}`,
            category: pkg.category === 'Tender' ? 'Tender PBJ' : `${pkg.category}`,
            title: `${pkg.code}: ${pkg.title}`,
            desc: `Nilai HPS: ${pkg.hps} • ${pkg.unit}`,
            time: `Batas: ${pkg.deadline}`,
            href: `/monitoring?paket=${encodeURIComponent(pkg.code)}`,
            badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            iconBg: 'bg-indigo-100',
            iconColor: 'text-indigo-600',
            icon: <Package className="w-4 h-4" />,
            timestamp: getUpdateTimestamp(pkg.updatedAt, idx)
          });
        });
    }

    // 4. Agenda & Jadwal (Bimtek, Rapat Kerja, Sosialisasi)
    if (agendaList && agendaList.length > 0) {
      agendaList
        .filter((a) => a.status !== 'Dibatalkan')
        .forEach((agenda, idx) => {
          list.push({
            id: `agenda-${agenda.id}`,
            category: `Agenda ${agenda.category}`,
            title: agenda.title,
            desc: `${agenda.location} • ${agenda.time}`,
            time: agenda.date || 'Jadwal Aktif',
            href: '/agenda',
            badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            iconBg: 'bg-emerald-100',
            iconColor: 'text-emerald-600',
            icon: <Calendar className="w-4 h-4" />,
            timestamp: getUpdateTimestamp(agenda.updatedAt, idx)
          });
        });
    }

    // 5. Regulasi & Aturan (Perpres, Permenaker, SE)
    if (regulasiList && regulasiList.length > 0) {
      regulasiList
        .filter((r) => r.status === 'Aktif')
        .forEach((reg, idx) => {
          list.push({
            id: `reg-${reg.id}`,
            category: reg.kategori || 'Regulasi JDIH',
            title: reg.nomor,
            desc: reg.tentang,
            time: `Tahun ${reg.tahun}`,
            href: '/informasi/peraturan',
            badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600',
            icon: <Scale className="w-4 h-4" />,
            timestamp: getUpdateTimestamp(reg.updatedAt, idx)
          });
        });
    }

    // 6. Standar SOP (Prosedur & Alur Kerja)
    if (sopList && sopList.length > 0) {
      sopList
        .filter((s) => s.status === 'Berlaku')
        .forEach((sop, idx) => {
          list.push({
            id: `sop-${sop.id}`,
            category: 'Standar SOP',
            title: `${sop.kode}: ${sop.judul}`,
            desc: `${sop.unit} • ${sop.tahapanCount} Tahapan Kerja`,
            time: sop.revisi || 'Berlaku',
            href: '/informasi/sop',
            badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
            iconBg: 'bg-teal-100',
            iconColor: 'text-teal-600',
            icon: <FileCheck className="w-4 h-4" />,
            timestamp: getUpdateTimestamp(sop.updatedAt, idx)
          });
        });
    }

    // Sort strictly descending by timestamp so newest updates appear at the very top
    list.sort((a, b) => b.timestamp - a.timestamp);

    // Ambil data CMS teratas (7 terupdate)
    return list.slice(0, 7);
  }, [packagesList, newsList, agendaList, regulasiList, sopList, siteSettings]);

  const unreadPublicCount = React.useMemo(() => {
    if (!isLoaded) return 0;
    return cmsNotifications.filter((item) => !seenNotifIds.includes(item.id)).length;
  }, [cmsNotifications, seenNotifIds, isLoaded]);

  const handleOpenNotifications = () => {
    const nextState = !isNotificationOpen;
    setIsNotificationOpen(nextState);
    if (nextState) {
      setIsMobileMenuOpen(false);
    }
  };

  const markSinglePublicNotifRead = (id: string) => {
    if (seenNotifIds.includes(id)) return;
    const mergedSeenIds = Array.from(new Set([...seenNotifIds, id]));
    setSeenNotifIds(mergedSeenIds);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ukpbj_public_seen_notif_ids', JSON.stringify(mergedSeenIds));
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const markAllPublicNotifsRead = () => {
    const mergedSeenIds = Array.from(new Set([...seenNotifIds, ...cmsNotifications.map((item) => item.id)]));
    setSeenNotifIds(mergedSeenIds);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ukpbj_public_seen_notif_ids', JSON.stringify(mergedSeenIds));
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const infoSubmenu = [
    { label: t('nav.menu_info_regulasi'), href: '/informasi/peraturan', icon: <Scale className="w-4 h-4" />, desc: t('nav.menu_info_regulasi_desc') },
    { label: t('nav.menu_info_panduan'), href: '/informasi/panduan', icon: <BookOpen className="w-4 h-4" />, desc: t('nav.menu_info_panduan_desc') },
    { label: t('nav.menu_info_sop'), href: '/informasi/sop', icon: <FileCheck className="w-4 h-4" />, desc: t('nav.menu_info_sop_desc') },
    { label: t('nav.menu_info_sertifikat'), href: '/informasi/sertifikat-pbj', icon: <Award className="w-4 h-4" />, desc: t('nav.menu_info_sertifikat_desc') },
    { label: t('nav.menu_info_tkdn'), href: '/informasi/tkdn', icon: <ShieldCheck className="w-4 h-4" />, desc: t('nav.menu_info_tkdn_desc') },
    { label: t('nav.menu_info_perizinan'), href: '/informasi/perizinan', icon: <FileSpreadsheet className="w-4 h-4" />, desc: t('nav.menu_info_perizinan_desc') },
    { label: t('nav.menu_info_pemilu'), href: '/informasi/pemilu', icon: <Vote className="w-4 h-4" />, desc: t('nav.menu_info_pemilu_desc') },
    { label: t('nav.menu_info_berita'), href: '/berita', icon: <Newspaper className="w-4 h-4" />, desc: t('nav.menu_info_berita_desc') },
  ];

  const aboutSubmenu = [
    { label: t('nav.menu_about_visi'), href: '/tentang#visi-misi', icon: <Target className="w-4 h-4" />, desc: t('nav.menu_about_visi_desc') },
    { label: t('nav.menu_about_maklumat'), href: '/tentang#maklumat', icon: <ScrollText className="w-4 h-4" />, desc: t('nav.menu_about_maklumat_desc') },
    { label: t('nav.menu_about_monitoring'), href: '/monitoring', icon: <BarChart3 className="w-4 h-4" />, desc: t('nav.menu_about_monitoring_desc') },
    { label: t('nav.menu_about_sop'), href: '/informasi/sop', icon: <Building2 className="w-4 h-4" />, desc: t('nav.menu_about_sop_desc') },
    { label: t('nav.menu_about_struktur'), href: '/tentang#struktur-organisasi', icon: <Users className="w-4 h-4" />, desc: t('nav.menu_about_struktur_desc') },
    { label: t('nav.menu_about_faq'), href: '/tentang#faq', icon: <HelpCircle className="w-4 h-4" />, desc: t('nav.menu_about_faq_desc') },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleLanguage = (lang: 'id' | 'en') => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const navLinks = [
    { label: t('nav.home'), href: '/', icon: <Home className="w-4 h-4" /> },
    { label: t('nav.info'), href: '/informasi', hasDropdown: true, dropdownType: 'info', icon: <FileText className="w-4 h-4" /> },
    { label: t('nav.services'), href: '/layanan', icon: <Briefcase className="w-4 h-4" /> },
    { label: t('nav.agenda'), href: '/agenda', icon: <Calendar className="w-4 h-4" /> },
    { label: t('nav.gallery'), href: '/galeri', icon: <ImageIcon className="w-4 h-4" /> },
    { label: t('nav.monitoring'), href: '/monitoring', icon: <BarChart3 className="w-4 h-4" /> },
    { label: t('nav.about'), href: '/tentang', hasDropdown: true, dropdownType: 'about', icon: <Building2 className="w-4 h-4" /> }
  ];

  const hasHeroOverlayNav = pathname === '/' || pathname === '/tentang' || pathname === '/galeri' || pathname === '/layanan';
  const isTransparentNav = hasHeroOverlayNav && !isScrolled;
  const shouldShowNav = isNavVisible || isMobileMenuOpen || isNotificationOpen || isLangMenuOpen || isA11yMenuOpen;

  return (
    <>
      <header
        className={`${hasHeroOverlayNav ? 'fixed top-0 left-0 right-0' : 'sticky top-0'} z-50 w-full transition-all duration-300 ${
          shouldShowNav ? 'translate-y-0' : '-translate-y-full'
        } ${
          isTransparentNav
            ? 'bg-gradient-to-b from-[#1E56A0]/35 via-[#1E56A0]/10 to-transparent'
            : isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_8px_30px_rgba(4,20,36,0.08)]'
            : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 lg:gap-8 py-1.5 lg:py-0">
          {/* LEFT: Spanning Logo Area (PETRONAS JindexNaviLeft Style) */}
          <div className="flex items-center flex-shrink-0 py-1 lg:py-2.5">
            <Link href="/" className="flex items-center group">
              <Image
                src={isTransparentNav ? '/logo-ukpbj-kemnaker-putih.png' : '/logo-ukpbj-kemnaker-new.png'}
                alt="Logo UKPBJ"
                width={170}
                height={50}
                className="h-8 sm:h-10 lg:h-11 w-auto object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* RIGHT: 2-Row Stacked Navigation (Top Utility + Hairline Divider + Bottom Main Nav) */}
          <div className="flex-1 flex flex-col items-end min-w-0">
            {/* TOP ROW (JindexNaviRightTop) */}
            <div
              className={`w-full flex items-center justify-end gap-2 sm:gap-3 py-1.5 lg:py-2 lg:border-b transition-colors ${
                isTransparentNav ? 'lg:border-white/25' : 'lg:border-slate-200'
              }`}
            >
              <span
                className={`hidden xl:inline-block text-[11px] font-medium tracking-wider mr-2 truncate transition-colors ${
                  isTransparentNav ? 'text-white/80' : 'text-[#0B2C5D]'
                }`}
              >
                {t('nav.gov_title')}
              </span>
            {/* Language Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} 
                onBlur={() => setTimeout(() => setIsLangMenuOpen(false), 200)}
                className={`transition-colors flex items-center space-x-0.5 sm:space-x-1 cursor-pointer px-2 py-1 rounded-full text-[10px] sm:text-xs ${
                  isTransparentNav
                    ? 'text-white/90 hover:text-[#5eead4] hover:bg-white/10'
                    : 'text-slate-700 hover:text-[#00857F] hover:bg-slate-100'
                }`}
              >
                <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="font-bold tracking-wider">{language.toUpperCase()}</span>
                <ChevronDown className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 relative z-10 transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180 text-accent-gold' : ''}`} />
              </button>

              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -16, scaleY: 0.92 }}
                    animate={{ opacity: 1, y: 0, scaleY: 1 }}
                    exit={{ opacity: 0, y: -12, scaleY: 0.92 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-36 origin-top-right bg-[#0A2246] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden border border-white/20 z-[70] text-white"
                  >
                    <div className="p-1">
                      <button 
                        onClick={() => toggleLanguage('id')}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors ${language === 'id' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-white/10 text-slate-200'}`}
                      >
                        <span className="flex items-center space-x-2.5">
                          <svg
                            viewBox="0 0 24 16"
                            aria-hidden="true"
                            className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs ring-1 ring-white/25"
                          >
                            <rect width="24" height="8" fill="#DC2626" />
                            <rect y="8" width="24" height="8" fill="#FFFFFF" />
                          </svg>
                          <span>Indonesia</span>
                        </span>
                      </button>
                      <button 
                        onClick={() => toggleLanguage('en')}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors ${language === 'en' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-white/10 text-slate-200'}`}
                      >
                        <span className="flex items-center space-x-2.5">
                          <svg
                            viewBox="0 0 60 40"
                            aria-hidden="true"
                            className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs ring-1 ring-white/25"
                          >
                            <rect width="60" height="40" fill="#012169" />
                            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
                            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
                            <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="12" />
                            <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
                          </svg>
                          <span>English</span>
                        </span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Accessibility Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsA11yMenuOpen(!isA11yMenuOpen)}
                className={`transition-colors flex items-center space-x-1 cursor-pointer px-1.5 sm:px-2 py-1 rounded-full text-[9px] sm:text-xs ${
                  isTransparentNav
                    ? 'text-slate-200 hover:text-amber-300 hover:bg-white/10'
                    : 'text-slate-600 hover:text-[#00857F] hover:bg-slate-100'
                }`}
              >
                <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span className="hidden xs:inline sm:inline">{t('nav.accessibility')}</span>
              </button>

              <AnimatePresence>
                {isA11yMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-72 bg-[#0A2246] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden border border-white/20 z-[70] text-white"
                  >
                    <div className="p-4 border-b border-white/10 bg-[#07172E]">
                      <h3 className="font-bold text-white">Mode Aksesibilitas</h3>
                      <p className="text-xs text-slate-400">Sesuaikan tampilan untuk kenyamanan Anda.</p>
                    </div>
                    
                    <div className="p-2 space-y-1">
                      {/* Toggle Large Text */}
                      <div 
                        onClick={() => a11y.toggleSetting('isLargeText')}
                        className="flex items-center justify-between p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-200">Perbesar Teks</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${a11y.isLargeText ? 'bg-blue-600' : 'bg-white/20'}`}>
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${a11y.isLargeText ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                      </div>

                      {/* Toggle High Contrast */}
                      <div 
                        onClick={() => a11y.toggleSetting('isHighContrast')}
                        className="flex items-center justify-between p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-200">Kontras Tinggi</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${a11y.isHighContrast ? 'bg-blue-600' : 'bg-white/20'}`}>
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${a11y.isHighContrast ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                      </div>

                      {/* Toggle Grayscale */}
                      <div 
                        onClick={() => a11y.toggleSetting('isGrayscale')}
                        className="flex items-center justify-between p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-200">Mode Monokrom</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${a11y.isGrayscale ? 'bg-blue-600' : 'bg-white/20'}`}>
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${a11y.isGrayscale ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                      </div>

                      {/* Toggle Highlight Links */}
                      <div 
                        onClick={() => a11y.toggleSetting('isHighlightLinks')}
                        className="flex items-center justify-between p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-200">Sorot Tautan</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${a11y.isHighlightLinks ? 'bg-blue-600' : 'bg-white/20'}`}>
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${a11y.isHighlightLinks ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                      </div>

                      {/* Toggle Reduce Motion */}
                      <div 
                        onClick={() => a11y.toggleSetting('isReduceMotion')}
                        className="flex items-center justify-between p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-200">Hentikan Animasi</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${a11y.isReduceMotion ? 'bg-blue-600' : 'bg-white/20'}`}>
                          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${a11y.isReduceMotion ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 border-t border-white/10">
                      <button 
                        onClick={() => { a11y.resetSettings(); setIsA11yMenuOpen(false); }}
                        className="w-full py-2 text-xs font-bold text-slate-400 hover:text-red-400 transition-colors"
                      >
                        Kembalikan ke Pengaturan Awal
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Unified Actions & Toggler (Visible on All Devices) */}
            <div className="flex items-center space-x-2.5 md:space-x-3.5">
              {/* Notification Bell */}
              <div className="relative">
                <button 
                  onClick={handleOpenNotifications}
                  className={`group flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-colors duration-200 relative cursor-pointer ${
                    isTransparentNav
                      ? 'text-white/90 hover:text-[#5eead4] hover:bg-white/10'
                      : 'text-slate-600 hover:text-[#00857F] hover:bg-slate-100'
                  }`}
                  title="Notifikasi & Pembaruan Terkini"
                >
                  <Bell className="w-4 h-4 sm:w-4.5 sm:h-4.5 transform group-hover:scale-110 transition-transform" />
                  {unreadPublicCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 px-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                      {unreadPublicCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {isNotificationOpen && (
                    <>
                      {/* Backdrop on mobile for clean focus & click-outside */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsNotificationOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[1050] sm:hidden"
                      />

                      <motion.div
                        initial={{ opacity: 0, y: -24, scaleY: 0.94 }}
                        animate={{ opacity: 1, y: 0, scaleY: 1 }}
                        exit={{ opacity: 0, y: -18, scaleY: 0.94 }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-x-4 top-16 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-96 max-w-sm sm:max-w-none mx-auto origin-top sm:origin-top-right bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.18)] rounded-2xl sm:rounded-3xl overflow-hidden z-[1051] flex flex-col max-h-[60vh] sm:max-h-[480px]"
                      >
                        {/* Header Panel */}
                        <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/90 shrink-0">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <h3 className="font-bold text-xs sm:text-sm text-primary-navy">Notifikasi & Pembaruan</h3>
                          </div>
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {unreadPublicCount > 0 && (
                              <button
                                type="button"
                                onClick={markAllPublicNotifsRead}
                                className="text-[10px] sm:text-[11px] text-primary-blue hover:underline font-bold cursor-pointer"
                              >
                                Tandai Dibaca
                              </button>
                            )}
                            <button
                              onClick={() => setIsNotificationOpen(false)}
                              className="p-1 -mr-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 text-xs font-bold"
                              title="Tutup Notifikasi"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                        
                        {/* Scrollable list of notifications */}
                        <div className="overflow-y-auto p-2.5 sm:p-3 space-y-2 bg-white flex-1 overscroll-contain">
                          {cmsNotifications.length > 0 ? (
                            cmsNotifications.map((item) => {
                              const isUnread = isLoaded && !seenNotifIds.includes(item.id);
                              return (
                                <Link
                                  key={item.id}
                                  href={item.href}
                                  onClick={() => {
                                    markSinglePublicNotifRead(item.id);
                                    setIsNotificationOpen(false);
                                  }}
                                  className={`p-2.5 sm:p-3 rounded-xl border transition-all flex items-start gap-2.5 sm:gap-3 group cursor-pointer block ${
                                    isUnread
                                      ? 'bg-blue-50/80 border-blue-200 hover:bg-blue-100/70 shadow-2xs'
                                      : 'bg-slate-50/70 border-slate-200/80 hover:bg-white'
                                  }`}
                                >
                                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-white text-slate-900 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform shadow-2xs [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
                                    {item.icon}
                                  </div>
                                  <div className="min-w-0 flex-1 space-y-0.5 sm:space-y-1">
                                    <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                                      <span className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold border max-w-[130px] sm:max-w-[170px] truncate ${
                                        isUnread
                                          ? 'bg-white text-blue-700 border-blue-200'
                                          : 'bg-slate-100 text-slate-600 border-slate-200'
                                      }`}>
                                        {item.category}
                                      </span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium">
                                          {item.time}
                                        </span>
                                        {isUnread && (
                                          <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                                        )}
                                      </div>
                                    </div>
                                    <h4 className={`text-[11px] sm:text-sm leading-snug line-clamp-1 sm:line-clamp-2 transition-colors ${
                                      isUnread
                                        ? 'font-extrabold text-primary-blue'
                                        : 'font-bold text-slate-800 group-hover:text-primary-blue'
                                    }`}>
                                      {item.title}
                                    </h4>
                                    <p className="text-[10px] sm:text-[11px] text-slate-500 leading-snug line-clamp-1 sm:line-clamp-2">
                                      {item.desc}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })
                          ) : (
                            <div className="p-6 sm:p-8 text-center text-slate-400 text-xs bg-white">
                              Belum ada notifikasi atau pembaruan konten baru.
                            </div>
                          )}
                        </div>
                        
                        {/* Bottom Footer Action */}
                        <div className="p-2.5 sm:p-3 bg-slate-50 border-t border-slate-100 shrink-0">
                          <Link 
                            href="/informasi/pembaruan" 
                            onClick={() => setIsNotificationOpen(false)}
                            className="w-full py-2 sm:py-2.5 px-3 sm:px-4 text-center text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-primary-navy to-primary-blue rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-98"
                          >
                            <span>Lihat Pusat Informasi & Pembaruan</span>
                            <span className="text-accent-gold">→</span>
                          </Link>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Elegant Search */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className={`hidden sm:flex group items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-colors duration-200 cursor-pointer ${
                  isTransparentNav
                    ? 'text-white/90 hover:text-[#5eead4] hover:bg-white/10'
                    : 'text-slate-600 hover:text-[#00857F] hover:bg-slate-100'
                }`}
                title="Cari (Ctrl+K)"
              >
                <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              {/* Mobile Navbar Toggler (Hidden when notification modal is active) */}
              <button 
                className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 border shadow-xs relative cursor-pointer ${
                  isNotificationOpen ? 'hidden' : ''
                } ${
                  isMobileMenuOpen 
                    ? 'bg-primary-navy text-white border-primary-navy shadow-lg z-[1001]' 
                    : isTransparentNav
                    ? 'bg-white/10 hover:bg-white/20 text-white border-white/20 z-10'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 z-10'
                }`}
                onClick={() => {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  if (!isMobileMenuOpen) {
                    setIsNotificationOpen(false);
                  }
                }}
                aria-label={isMobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
              >
                <div className="w-5 h-4 flex flex-col justify-between items-center relative pointer-events-none">
                  <motion.span
                    animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className={`w-5 h-0.5 rounded-full origin-center ${isMobileMenuOpen || isTransparentNav ? 'bg-white' : 'bg-slate-700'}`}
                  />
                  <motion.span
                    animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                    className={`w-5 h-0.5 rounded-full ${isMobileMenuOpen || isTransparentNav ? 'bg-white' : 'bg-slate-700'}`}
                  />
                  <motion.span
                    animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className={`w-5 h-0.5 rounded-full origin-center ${isMobileMenuOpen || isTransparentNav ? 'bg-white' : 'bg-slate-700'}`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* BOTTOM ROW (JindexNaviRightBtm - Main Desktop Nav Links) */}
          <nav 
            className="hidden lg:flex items-center justify-end space-x-1 relative py-0.5"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navLinks.map((item) => {
              const isCurrentActive = item.hasDropdown
                ? (item.dropdownType === 'info' ? pathname.startsWith('/informasi') : pathname.startsWith('/tentang'))
                : (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href));
              const isHighlighted = hoveredNav !== null ? hoveredNav === item.href : isCurrentActive;

              if (item.hasDropdown) {
                const isInfo = item.dropdownType === 'info';
                const isDropdownOpen = isInfo ? isInfoDropdownOpen : isAboutDropdownOpen;
                const setDropdownOpen = isInfo ? setIsInfoDropdownOpen : setIsAboutDropdownOpen;
                const submenuList = isInfo ? infoSubmenu : aboutSubmenu;

                return (
                  <div 
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      setDropdownOpen(true);
                      setHoveredNav(item.href);
                    }}
                    onMouseLeave={() => {
                      setDropdownOpen(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      className="relative px-3.5 py-5 text-sm font-semibold transition-colors duration-200 group flex items-center gap-1.5"
                    >
                      <span className={`relative z-10 transition-colors duration-200 ${
                        isTransparentNav
                          ? isHighlighted
                            ? 'text-white font-bold'
                            : 'text-white/85 group-hover:text-[#5eead4]'
                          : isHighlighted
                          ? 'text-[#041424] font-bold'
                          : 'text-slate-600 group-hover:text-[#00857F]'
                      }`}>
                        {item.label}
                      </span>
                      <ChevronDown className={`w-3.5 h-3.5 relative z-10 transition-transform duration-200 ${
                        isTransparentNav
                          ? `text-white/75 ${isDropdownOpen ? 'rotate-180 text-[#5eead4]' : ''}`
                          : `text-slate-400 ${isDropdownOpen ? 'rotate-180 text-[#00857F]' : ''}`
                      }`} />
                      
                      {/* Corporate Teal Underline Indicator */}
                      {isHighlighted && (
                        <motion.span 
                          layoutId="activeNavUnderline"
                          className={`absolute bottom-0 inset-x-2 h-[3px] rounded-full pointer-events-none ${
                            isTransparentNav
                              ? 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.6)]'
                              : 'bg-[#2563EB]'
                          }`}
                          transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.7 }}
                        />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className={`absolute ${isInfo ? 'left-1/2 -translate-x-1/2 w-[540px]' : 'right-0 w-[300px]'} mt-2 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] border-2 border-slate-200 p-3.5 z-50 overflow-hidden`}
                        >
                          <div className="px-3 py-2 border-b border-slate-100 mb-2">
                            <span className="text-xs font-bold text-primary-navy uppercase tracking-wider">
                              {isInfo ? 'Kanal Informasi & Dokumen' : 'Profil & Tata Kelola'}
                            </span>
                          </div>

                          <div className={isInfo ? "grid grid-cols-2 gap-1.5" : "flex flex-col gap-1"}>
                            {submenuList.map((sub, idx) => (
                              <Link
                                key={idx}
                                href={sub.href}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-200 group/sub"
                              >
                                <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 border border-slate-200/60 flex items-center justify-center text-sm flex-shrink-0 group-hover/sub:bg-primary-navy group-hover/sub:text-white group-hover/sub:border-primary-navy transition-all shadow-2xs">
                                  {sub.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-bold text-slate-800 group-hover/sub:text-primary-blue transition-colors truncate">
                                    {sub.label}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.href)}
                  className="relative px-3.5 py-5 text-sm font-semibold transition-colors duration-200 group"
                >
                  <span className={`relative z-10 transition-colors duration-200 ${
                    isTransparentNav
                      ? isHighlighted
                        ? 'text-white font-bold'
                        : 'text-white/85 group-hover:text-[#5eead4]'
                      : isHighlighted
                      ? 'text-[#041424] font-bold'
                      : 'text-slate-600 group-hover:text-[#00857F]'
                  }`}>
                    {item.label}
                  </span>
                  
                  {/* Corporate Teal Underline Indicator */}
                  {isHighlighted && (
                    <motion.span 
                      layoutId="activeNavUnderline"
                      className={`absolute bottom-0 inset-x-2 h-[3px] rounded-full pointer-events-none ${
                        isTransparentNav
                          ? 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.6)]'
                          : 'bg-[#2563EB]'
                      }`}
                      transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.7 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>


        </div>
      </div>
    </header>

      {/* Mobile Navigation Side Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[999] lg:hidden">
            {/* Dark Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Side Drawer Panel */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="relative w-[82%] max-w-[340px] h-full bg-white border-r border-slate-200 shadow-2xl z-[1000] flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Header with Logos */}
                <div className="p-5 border-b border-slate-100 flex items-center space-x-3 bg-slate-50/80">
                  <Image 
                    src="/logo-kemnaker.png" 
                    alt="Logo Kementerian Ketenagakerjaan" 
                    width={40} 
                    height={40} 
                    className="h-9 w-auto object-contain drop-shadow-xs" 
                  />
                  <div className="h-7 border-l border-slate-200"></div>
                  <Image 
                    src="/logo-ukpbj-kemnaker-new.png" 
                    alt="Logo UKPBJ" 
                    width={130} 
                    height={40} 
                    className="h-8 w-auto object-contain drop-shadow-xs" 
                  />
                </div>

                {/* Menu Item List */}
                <div className="py-2 px-4 divide-y divide-slate-100">
                  {navLinks.map((item) => {
                    if (item.hasDropdown) {
                      const isInfo = item.dropdownType === 'info';
                      const isAccordionOpen = isInfo ? isMobileInfoOpen : isMobileAboutOpen;
                      const setIsAccordionOpen = isInfo ? setIsMobileInfoOpen : setIsMobileAboutOpen;
                      const isCurrentActive = isInfo ? pathname.startsWith('/informasi') : pathname.startsWith('/tentang');
                      const submenuList = isInfo ? infoSubmenu : aboutSubmenu;

                      return (
                        <div key={item.label} className="py-1">
                          <div className="w-full py-1.5 px-2 flex items-center justify-between gap-2">
                            <Link
                              href={item.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className={`flex-1 py-1.5 flex items-center gap-3 transition-colors group ${
                                isCurrentActive
                                  ? 'text-[#0B2C5D] font-bold'
                                  : 'text-slate-700 font-semibold hover:text-[#1D4ED8]'
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                                isCurrentActive
                                  ? 'bg-gradient-to-br from-[#0B2C5D] to-[#1D4ED8] text-white shadow-sm shadow-blue-900/20'
                                  : 'bg-slate-100 text-[#0B2C5D]/75 group-hover:bg-blue-50 group-hover:text-[#1D4ED8]'
                              }`}>
                                {item.icon}
                              </div>
                              <span className="text-sm font-semibold">{item.label}</span>
                            </Link>
                            <button
                              type="button"
                              onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                              aria-label={`${item.label} submenu`}
                              aria-expanded={isAccordionOpen}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                                isAccordionOpen
                                  ? 'bg-[#1D4ED8] text-white rotate-90 shadow-xs'
                                  : 'bg-blue-50 text-[#0B2C5D] hover:bg-[#1D4ED8] hover:text-white'
                              }`}
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Mobile Submenu Accordion */}
                          <AnimatePresence>
                            {isAccordionOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="pl-3 pr-1 py-1 space-y-1 overflow-hidden"
                              >
                                {submenuList.map((sub, idx) => (
                                  <Link
                                    key={idx}
                                    href={sub.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-primary-navy hover:bg-slate-50 transition-colors group/sub"
                                  >
                                    <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0 group-hover/sub:bg-primary-navy group-hover/sub:text-white transition-colors shadow-2xs">
                                      {sub.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-semibold truncate">{sub.label}</p>
                                    </div>
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`py-3 px-2 flex items-center justify-between transition-colors group ${
                          pathname === item.href
                            ? 'text-[#0B2C5D] font-bold'
                            : 'text-slate-700 font-semibold hover:text-[#1D4ED8]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                            pathname === item.href
                              ? 'bg-gradient-to-br from-[#0B2C5D] to-[#1D4ED8] text-white shadow-sm shadow-blue-900/20'
                              : 'bg-slate-100 text-[#0B2C5D]/75 group-hover:bg-blue-50 group-hover:text-[#1D4ED8]'
                          }`}>
                            {item.icon}
                          </div>
                          <span className="text-sm font-semibold">{item.label}</span>
                        </div>
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                          pathname === item.href
                            ? 'bg-[#1D4ED8] text-white shadow-xs'
                            : 'bg-blue-50 text-[#0B2C5D] group-hover:bg-[#1D4ED8] group-hover:text-white'
                        }`}>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Bottom Actions & CTA */}
              <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
                <div className="flex gap-2">
                  <button 
                    onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(true); }}
                    className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold shadow-xs hover:bg-slate-50 transition-colors"
                  >
                    <Search className="w-4 h-4 text-primary-navy" />
                    <span>Pencarian</span>
                  </button>
                  <Link 
                    href="/informasi"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold shadow-xs hover:bg-slate-50 transition-colors relative"
                  >
                    <Bell className="w-4 h-4 text-primary-navy" />
                    <span>Notifikasi</span>
                    {unreadPublicCount > 0 && (
                      <span className="px-1.5 min-w-[16px] h-[16px] rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center absolute top-1.5 right-1.5 animate-pulse">
                        {unreadPublicCount}
                      </span>
                    )}
                  </Link>
                </div>

                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-navy to-primary-blue text-white py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <User className="w-4 h-4" />
                  <span>Masuk Portal</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Search Command Palette Overlay */}
      <SearchPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
