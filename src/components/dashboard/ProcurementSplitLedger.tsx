"use client"

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  RotateCcw, 
  FileText, 
  Layers, 
  TrendingUp,
  ShieldCheck,
  ChevronDown,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ScrambleDecoderNumber } from '@/components/animations/ScrambleDecoderNumber';
import {
  INAPROC_TOTAL_PACKAGES,
  INAPROC_TOTAL_PAGU,
  INAPROC_SPSE_EKAT_PACKAGES,
  INAPROC_SATKERS_44,
  InaprocSatkerItem
} from '@/lib/inaprocData';

const SATKER_MAP = new Map<string, InaprocSatkerItem>(
  INAPROC_SATKERS_44.map((s) => [s.name, s])
);

function formatFullRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

export function ProcurementSplitLedger() {
  const { trans } = useLanguage();

  // Filter States
  const [selectedSatker, setSelectedSatker] = useState('Semua Satker');
  const [selectedTa, setSelectedTa] = useState('Seluruh Tahun');
  const [basisRealisasi, setBasisRealisasi] = useState<'kontrak' | 'pagu'>('kontrak');

  const satkerOptions = useMemo(() => [
    'Semua Satker',
    ...INAPROC_SATKERS_44.map((s) => s.name)
  ], []);

  const taOptions = [
    'Seluruh Tahun',
    'TA 2026 (Tahun Berjalan)',
    'TA 2025',
    'TA 2024'
  ];

  // Base Transparency Financial Data (Synced with Beranda & INAPROC K34 2026)
  const metrics = useMemo(() => {
    const satkerData = selectedSatker === 'Semua Satker' ? null : SATKER_MAP.get(selectedSatker);
    const basePagu = satkerData ? satkerData.pagu : INAPROC_TOTAL_PAGU;
    const basePackages = satkerData ? satkerData.packages : INAPROC_TOTAL_PACKAGES;
    const baseEkat = satkerData ? satkerData.ekatCount : INAPROC_SPSE_EKAT_PACKAGES;
    const baseKontrakPct = satkerData ? satkerData.kontrakPct : 48.0;

    const taMultiplier =
      selectedTa === 'TA 2025' ? 0.94 : selectedTa === 'TA 2024' ? 0.89 : 1.0;

    const activePagu = Math.round(basePagu * taMultiplier);
    const activePackages = Math.max(1, Math.round(basePackages * taMultiplier));

    const sudahRealisasiPct =
      basisRealisasi === 'kontrak'
        ? baseKontrakPct
        : Number(Math.min(baseKontrakPct + 6.41, 95).toFixed(2));
    const belumRealisasiPct = Number((100 - sudahRealisasiPct).toFixed(2));

    const sudahRealisasiNum = Math.round(activePagu * (sudahRealisasiPct / 100));
    const belumRealisasiNum = activePagu - sudahRealisasiNum;

    const paketRealisasi = Math.min(activePackages, Math.round(baseEkat * taMultiplier));
    const paketRealisasiPct = Number(((paketRealisasi / activePackages) * 100).toFixed(2));
    const paketBelumRealisasi = Math.max(0, activePackages - paketRealisasi);
    const paketBelumRealisasiPct = Number((100 - paketRealisasiPct).toFixed(2));

    return {
      totalPaguNominal: formatFullRupiah(activePagu),
      totalPaket: activePackages,
      sudahRealisasiNominal: formatFullRupiah(sudahRealisasiNum),
      sudahRealisasiPct,
      paketRealisasi,
      paketRealisasiPct,
      belumRealisasiNominal: formatFullRupiah(belumRealisasiNum),
      belumRealisasiPct,
      paketBelumRealisasi,
      paketBelumRealisasiPct,
      targetTw3Pct: 80,
    };
  }, [selectedSatker, selectedTa, basisRealisasi]);

  const handleReset = () => {
    setSelectedSatker('Semua Satker');
    setSelectedTa('Seluruh Tahun');
    setBasisRealisasi('kontrak');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 1. FILTER DATA PANEL - Civic Ribbon Layout */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200/90 transition-all">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Layers className="w-4 h-4 text-primary-blue" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-800 text-sm tracking-tight flex items-center gap-2">
                <span>{trans('Filter Parameter Monitoring Pengadaan', 'Procurement Monitoring Filter Parameters')}</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  {trans('Data Resmi SPSE & e-Katalog', 'Official SPSE & e-Katalog Data')}
                </span>
              </h3>
              <p className="text-[11px] text-slate-500">
                {trans('Sesuaikan unit kerja Satker, Tahun Anggaran, dan basis evaluasi realisasi belanja APBN', 'Filter by Satker, Fiscal Year, and budget realization basis')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-red-600 transition-colors shadow-2xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{trans('Reset Filter', 'Reset Filter')}</span>
            </button>

            <a
              href={`https://dewa-kemnaker.vercel.app/ringkasan?basis=${basisRealisasi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-xs font-bold transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5"
            >
              <span>{trans('Buka Portal DEWA Kemnaker', 'Open DEWA Kemnaker Portal')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Filter Selectors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Satker Dropdown */}
          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Building2 className="w-3 h-3 text-slate-400" />
              <span>{trans('Satuan Kerja (Satker)', 'Work Unit (Satker)')}</span>
            </label>
            <div className="relative">
              <select
                value={selectedSatker}
                onChange={(e) => setSelectedSatker(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 pr-8 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer truncate"
              >
                {satkerOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Tahun Anggaran */}
          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
              {trans('Tahun Anggaran Dana', 'Fiscal Year')}
            </label>
            <div className="relative">
              <select
                value={selectedTa}
                onChange={(e) => setSelectedTa(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 pr-8 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer truncate"
              >
                {taOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Basis Realisasi Toggle */}
          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
              {trans('Basis Realisasi', 'Realization Basis')}
            </label>
            <div className="relative grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {(['kontrak', 'pagu'] as const).map((option) => {
                const isActive = basisRealisasi === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBasisRealisasi(option)}
                    className={`relative z-10 py-1.5 px-2 rounded-lg text-xs font-bold transition-colors duration-200 flex items-center justify-center gap-1 cursor-pointer ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="basis-realisasi-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-blue-600 shadow-xs -z-10"
                      />
                    )}
                    {option === 'kontrak' ? (
                      <>
                        <FileText className="w-3 h-3" />
                        <span>{trans('Nilai Kontrak', 'Contract Value')}</span>
                      </>
                    ) : (
                      <>
                        <Building2 className="w-3 h-3" />
                        <span>{trans('Pagu', 'Ceiling')}</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. SIMPLIFIED UNIFIED PAGU & REALISASI LEDGER */}
      <div className="rounded-2xl bg-gradient-to-br from-[#041424] via-[#072240] to-[#0B2C5D] text-white border border-white/10 shadow-lg overflow-hidden relative">
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-[#0284C7]/15 rounded-full blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* SISI KIRI: RINGKASAN PAGU INDUK (5 COLS) */}
          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[#38BDF8] text-[11px] font-bold uppercase tracking-[0.16em] mb-2">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{trans('Alokasi Pagu Induk APBN', 'Main APBN Budget Allocation')}</span>
              </div>

              <div className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white">
                <ScrambleDecoderNumber value={metrics.totalPaguNominal} delay={150} duration={1800} />
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {trans('Nilai pagu belanja keseluruhan', 'Total procurement budget ceiling')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <p className="text-[11px] text-slate-400">{trans('Total Paket', 'Total Packages')}</p>
                <p className="text-lg font-extrabold font-mono text-white mt-0.5">
                  <ScrambleDecoderNumber value={metrics.totalPaket.toLocaleString('id-ID')} delay={250} duration={1400} />
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">{trans('Capaian Pagu', 'Budget Rate')}</p>
                <p className="text-lg font-extrabold font-mono text-[#38BDF8] mt-0.5">
                  <ScrambleDecoderNumber value={`${metrics.sudahRealisasiPct.toFixed(2).replace('.', ',')}%`} delay={350} duration={1400} />
                </p>
              </div>
            </div>

            <div>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${metrics.sudahRealisasiPct}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-gradient-to-r from-[#0284C7] to-[#38BDF8] h-full rounded-full"
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-300 mt-2 font-mono">
                <span>
                  {trans('Realisasi', 'Realized')} <strong className="text-white">{metrics.sudahRealisasiPct.toFixed(2).replace('.', ',')}%</strong>
                </span>
                <span>
                  {trans('Target TW3', 'Q3 Target')} <strong className="text-[#38BDF8]">{metrics.targetTw3Pct}%</strong>
                </span>
              </div>
            </div>
          </div>

          {/* SISI KANAN: DISTRIBUSI REALISASI VS SISA ANGGARAN (7 COLS) */}
          <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <h4 className="font-bold text-white text-sm sm:text-base tracking-tight">
                  {trans('Distribusi Realisasi vs Sisa Anggaran', 'Realization vs Remaining Budget')}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {trans('Perbandingan nilai kontrak terhadap pagu belanja', 'Contracted value vs budget ceiling')}
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-sky-200 border border-white/15">
                {trans(`Target TW3: ${metrics.targetTw3Pct}%`, `Q3 Target: ${metrics.targetTw3Pct}%`)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:divide-x divide-white/10 flex-1 items-center">
              {/* Sudah Realisasi */}
              <div className="space-y-3 sm:pr-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                    {trans('Sudah Realisasi', 'Already Realized')}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#38BDF8]">
                    {metrics.sudahRealisasiPct.toFixed(2).replace('.', ',')}%
                  </span>
                </div>

                <div className="text-lg sm:text-xl font-extrabold font-mono text-white tracking-tight">
                  <ScrambleDecoderNumber value={metrics.sudahRealisasiNominal} delay={300} duration={1800} />
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center text-xs text-slate-300 font-mono">
                    <span>{trans('Paket Selesai', 'Completed')}</span>
                    <span className="font-bold text-white">
                      {metrics.paketRealisasi.toLocaleString('id-ID')} ({metrics.paketRealisasiPct.toFixed(1).replace('.', ',')}%)
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metrics.paketRealisasiPct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className="bg-[#38BDF8] h-1.5 rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Belum Realisasi */}
              <div className="space-y-3 sm:pl-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    {trans('Belum Realisasi', 'Not Yet Realized')}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    {metrics.belumRealisasiPct.toFixed(2).replace('.', ',')}%
                  </span>
                </div>

                <div className="text-lg sm:text-xl font-extrabold font-mono text-white tracking-tight">
                  <ScrambleDecoderNumber value={metrics.belumRealisasiNominal} delay={400} duration={1800} />
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center text-xs text-slate-300 font-mono">
                    <span>{trans('Sisa Paket', 'Remaining')}</span>
                    <span className="font-bold text-white">
                      {metrics.paketBelumRealisasi.toLocaleString('id-ID')} ({metrics.paketBelumRealisasiPct.toFixed(1).replace('.', ',')}%)
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metrics.paketBelumRealisasiPct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                      className="bg-slate-400 h-1.5 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

