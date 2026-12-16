"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { FadeIn } from '@/components/animations/FadeIn';

interface FaqItem {
  id: string;
  category: 'umum' | 'penyedia' | 'tender' | 'layanan';
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

const FAQ_CATEGORIES = [
  { key: 'all', id: 'Semua Topik', en: 'All Topics' },
  { key: 'umum', id: 'Umum & Portal', en: 'General & Portal' },
  { key: 'penyedia', id: 'Calon Penyedia', en: 'Vendors' },
  { key: 'tender', id: 'Tender & E-Purchasing', en: 'Tender & E-Purchasing' },
  { key: 'layanan', id: 'Pengaduan & Layanan', en: 'Support & Complaints' },
] as const;

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'umum',
    questionId: 'Apa itu Portal UKPBJ Kementerian Ketenagakerjaan RI?',
    questionEn: 'What is the UKPBJ Ministry of Manpower RI Portal?',
    answerId:
      'Portal UKPBJ Kemnaker RI adalah pusat informasi dan layanan digital terpadu untuk memantau pengadaan barang/jasa, standar operasional prosedur (SOP), regulasi, agenda kegiatan, serta realisasi anggaran di lingkungan Kementerian Ketenagakerjaan RI secara transparan.',
    answerEn:
      'The UKPBJ Kemnaker RI Portal is an integrated digital information and service hub for transparently monitoring public procurement, SOPs, regulations, event schedules, and budget realization across the Ministry of Manpower RI.',
  },
  {
    id: 'faq-2',
    category: 'penyedia',
    questionId: 'Bagaimana cara mendaftar dan ikut serta sebagai penyedia barang/jasa?',
    questionEn: 'How do I register and participate as a goods/services vendor?',
    answerId:
      'Calon penyedia dapat mendaftarkan akun perusahaan melalui Sistem Pengadaan Secara Elektronik (SPSE) / Portal INAPROC LKPP yang terhubung di menu Layanan, lalu melengkapi data kualifikasi SIKAP agar dapat mengikuti paket E-Purchasing, Tender, maupun Pengadaan Langsung.',
    answerEn:
      'Prospective vendors can register a company account through SPSE / the INAPROC LKPP Portal linked in the Services menu and complete their SIKAP qualification profile to participate in E-Purchasing, Tenders, or Direct Procurement.',
  },
  {
    id: 'faq-3',
    category: 'tender',
    questionId: 'Di mana saya bisa melihat daftar paket pengadaan dan progres realisasi anggaran?',
    questionEn: 'Where can I view procurement packages and budget realization progress?',
    answerId:
      'Seluruh data paket pengadaan 44 Satker, komposisi metode pemilihan, serta capaian realisasi pagu APBN dapat dipantau langsung secara terbuka melalui halaman Monitoring Pengadaan.',
    answerEn:
      'All procurement packages across 44 work units, selection method proportions, and APBN budget realization metrics can be tracked openly on the Procurement Monitoring page.',
  },
  {
    id: 'faq-4',
    category: 'tender',
    questionId: 'Apakah jadwal pelaksanaan tender dan pengadaan diperbarui secara berkala?',
    questionEn: 'Are tender and procurement schedules updated regularly?',
    answerId:
      'Ya. Data paket dan status pengadaan disinkronkan secara berkala dengan portal data terbuka INAPROC LKPP serta diperbarui oleh pengelola UKPBJ Kemnaker RI.',
    answerEn:
      'Yes. Package data and procurement statuses are synchronized regularly with the INAPROC LKPP open data portal and maintained by UKPBJ Kemnaker RI administrators.',
  },
  {
    id: 'faq-5',
    category: 'layanan',
    questionId: 'Bagaimana cara mengajukan konsultasi hukum PBJ atau pengaduan pengadaan?',
    questionEn: 'How can I submit a procurement legal consultation or complaint?',
    answerId:
      'Anda dapat mengakses layanan advokasi, konsultasi, dan pengaduan melalui menu Layanan, menghubungi kontak resmi ukpbj@kemnaker.go.id, atau menggunakan asisten virtual DEWA di pojok kanan bawah layar.',
    answerEn:
      'You can access advocacy, consultation, and complaint services via the Services menu, email ukpbj@kemnaker.go.id, or use the DEWA virtual assistant in the bottom-right corner.',
  },
  {
    id: 'faq-6',
    category: 'umum',
    questionId: 'Di mana saya dapat mengunduh dokumen SOP dan peraturan pengadaan terbaru?',
    questionEn: 'Where can I download the latest SOP documents and procurement regulations?',
    answerId:
      'Dokumen lengkap Standar Operasional Prosedur (SOP), regulasi, panduan teknis, dan informasi TKDN tersedia di menu Informasi pada bilah navigasi utama.',
    answerEn:
      'Complete SOP documents, regulations, technical guides, and TKDN information are available under the Information menu in the main navigation bar.',
  },
];

export function FaqSection() {
  const { trans } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const leftFaqs = useMemo(
    () => filteredFaqs.filter((_, idx) => idx % 2 === 0),
    [filteredFaqs]
  );
  const rightFaqs = useMemo(
    () => filteredFaqs.filter((_, idx) => idx % 2 === 1),
    [filteredFaqs]
  );

  const renderFaqCard = (faq: (typeof FAQ_ITEMS)[number], idx: number) => {
    const isOpen = openId === faq.id;
    return (
      <motion.div
        key={faq.id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
          isOpen
            ? 'bg-blue-50/40 border-blue-300 shadow-sm'
            : 'bg-white border-slate-200/90 hover:border-blue-200 shadow-2xs'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenId(isOpen ? null : faq.id)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <span className="font-bold text-sm sm:text-[15px] text-[#0B2C5D] leading-snug">
            {trans(faq.questionId, faq.questionEn)}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
              isOpen
                ? 'bg-[#1D4ED8] text-white rotate-180'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-4 pt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-blue-100/80">
                <p className="pt-3">{trans(faq.answerId, faq.answerEn)}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section
      className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden border-t border-slate-100"
      id="faq"
    >
      {/* Subtle Ambient Blue Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(37,99,235,0.06)_0%,transparent_45%),radial-gradient(circle_at_10%_85%,rgba(56,189,248,0.06)_0%,transparent_45%)]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* 1. Editorial Banner (Matching Reference Layout with Kemnaker Blue Theme) */}
        <FadeIn direction="up" className="mb-8 sm:mb-10">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-[#0B2C5D] via-[#134488] to-[#1D4ED8] text-white shadow-xl border border-blue-200/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Text Content */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:px-12 lg:py-10 relative z-10">
                <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-tight text-white mb-3">
                  {trans('Pertanyaan yang Sering Diajukan (FAQ)', 'Frequently Asked Questions (FAQ)')}
                </h2>
                <p className="text-xs sm:text-sm lg:text-base text-slate-100/90 leading-relaxed max-w-xl">
                  {trans(
                    'Temukan panduan praktis dan jawaban cepat mengenai ekosistem pengadaan barang dan jasa di Kementerian Ketenagakerjaan RI.',
                    'Find practical guides and quick answers about the public procurement ecosystem at the Ministry of Manpower RI.'
                  )}
                </p>
              </div>

              {/* Right 3D Team Illustration */}
              <div className="lg:col-span-5 relative h-52 sm:h-60 lg:h-[260px] flex items-end justify-center lg:justify-end overflow-hidden">
                <div
                  className="relative w-full h-full"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
                  }}
                >
                  <Image
                    src="/faq-banner-team.jpg"
                    alt={trans('Tim Layanan Informasi UKPBJ Kemnaker RI', 'UKPBJ Kemnaker RI Information Team')}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 2. Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {FAQ_CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.key);
                  const firstMatch =
                    cat.key === 'all'
                      ? FAQ_ITEMS[0]
                      : FAQ_ITEMS.find((f) => f.category === cat.key);
                  setOpenId(firstMatch ? firstMatch.id : null);
                }}
                initial={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  activeCategory === cat.key
                    ? 'bg-[#0B2C5D] text-white border-[#0B2C5D] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#0B2C5D]'
                }`}
              >
                {trans(cat.id, cat.en)}
              </motion.button>
            ))}
          </div>

          <Link
            href="/layanan"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1D4ED8] hover:text-[#0B2C5D] transition-colors group"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{trans('Butuh Bantuan Lainnya?', 'Need Further Assistance?')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3. Interactive FAQ Accordion List (2 Independent Columns on Desktop) */}
        <div className="flex flex-col gap-4 lg:hidden">
          {filteredFaqs.map((faq, idx) => renderFaqCard(faq, idx))}
        </div>
        <div className="hidden lg:grid lg:grid-cols-2 gap-4 items-start">
          <div className="flex flex-col gap-4">
            {leftFaqs.map((faq, idx) => renderFaqCard(faq, idx * 2))}
          </div>
          <div className="flex flex-col gap-4">
            {rightFaqs.map((faq, idx) => renderFaqCard(faq, idx * 2 + 1))}
          </div>
        </div>
      </div>
    </section>
  );
}
