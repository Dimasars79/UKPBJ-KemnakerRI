"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Building2, 
  FileText, 
  Users, 
  Handshake, 
  Settings, 
  ShieldCheck, 
  GraduationCap, 
  Landmark, 
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface NodeItem {
  id: string;
  titleId: string;
  titleEn: string;
  subtitleId?: string;
  subtitleEn?: string;
  roleBadgeId: string;
  roleBadgeEn: string;
  descId: string;
  descEn: string;
  tugasId: string[];
  tugasEn: string[];
  icon: React.ReactNode;
  clickable?: boolean;
  theme: {
    cardBg: string;
    border: string;
    accentBar: string;
    iconBg: string;
    iconColor: string;
    badgeBg: string;
    badgeText: string;
    hoverShadow: string;
  };
}

export const OrganizationChart = () => {
  const { trans } = useLanguage();
  const [hoveredState, setHoveredState] = useState<{
    node: NodeItem;
    left: number;
    top: number;
    openUpward: boolean;
  } | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openNodeDropdown = (node: NodeItem, el: HTMLElement) => {
    if (node.clickable === false) return;
    clearCloseTimer();

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const rect = el.getBoundingClientRect();
    const wrapRect = wrapper.getBoundingClientRect();
    const dropdownWidth = Math.min(350, window.innerWidth - 24);

    // Position relative to wrapperRef so ancestor transform/filter never breaks coordinates
    const idealLeft = rect.left - wrapRect.left + rect.width / 2 - dropdownWidth / 2;
    const minLeft = 8 - wrapRect.left;
    const maxLeft = window.innerWidth - dropdownWidth - 8 - wrapRect.left;
    const left = Math.max(minLeft, Math.min(idealLeft, maxLeft));

    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward = spaceBelow < 240 && rect.top > 260;
    const top = openUpward
      ? rect.top - wrapRect.top - 8
      : rect.bottom - wrapRect.top + 8;

    setHoveredState({ node, left, top, openUpward });
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setHoveredState(null);
    }, 130);
  };

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  const nodes: Record<string, NodeItem> = {
    kepalaUkpbj: {
      id: 'kepalaUkpbj',
      titleId: 'Kepala UKPBJ',
      titleEn: 'Head of UKPBJ',
      subtitleId: 'Pimpinan Unit Kerja & Pengarah Kebijakan',
      subtitleEn: 'Head of Unit & Policy Director',
      roleBadgeId: 'Pimpinan Utama',
      roleBadgeEn: 'Executive Leadership',
      descId: 'Pimpinan tertinggi Unit Kerja Pengadaan Barang/Jasa Kemnaker RI yang memegang mandat perumusan kebijakan, pengawasan strategis, dan tata kelola pengadaan kementerian.',
      descEn: 'Highest executive leader of UKPBJ Kemnaker holding the strategic mandate for policy formulation, supervision, and ministry-wide procurement governance.',
      tugasId: [
        'Menetapkan arah kebijakan dan strategi pengadaan tahunan.',
        'Mengoordinasikan pelaksanaan tata kelola pengadaan yang transparan dan akuntabel.',
        'Membina hubungan kelembagaan dengan instansi pembina (LKPP) dan pengawas.'
      ],
      tugasEn: [
        'Establish strategic procurement policies and annual operational milestones.',
        'Coordinate transparent and accountable procurement implementation.',
        'Foster institutional partnerships with LKPP and supervisory bodies.'
      ],
      icon: <Landmark className="w-6 h-6 text-[#38BDF8]" />,
      theme: {
        cardBg: 'bg-gradient-to-r from-[#041424] via-[#0B2C5D] to-[#0B4EA2] text-white',
        border: 'border-[#38BDF8]/40',
        accentBar: 'bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#0284C7]',
        iconBg: 'bg-white/10 ring-1 ring-[#38BDF8]/30',
        iconColor: 'text-[#38BDF8]',
        badgeBg: 'bg-[#38BDF8]/15',
        badgeText: 'text-[#38BDF8] border border-[#38BDF8]/30',
        hoverShadow: 'hover:shadow-xl hover:shadow-blue-950/30 hover:border-[#38BDF8]'
      }
    },
    kepalaBagian: {
      id: 'kepalaBagian',
      titleId: 'Kepala Bagian Layanan Pengadaan',
      titleEn: 'Head of Procurement Services',
      subtitleId: 'Koordinator Operasional Layanan',
      subtitleEn: 'Operational Service Coordinator',
      roleBadgeId: 'Koordinator',
      roleBadgeEn: 'Coordinator',
      descId: 'Pejabat struktural yang mengoordinasikan kelancaran pelaksanaan tugas Tim Pengelolaan PBJ, Kelembagaan & SDM, Layanan SPSE, serta Sekretariat.',
      descEn: 'Structural coordinator overseeing operational synergies between Procurement, Institutional/HR, SPSE Systems, and Secretariat teams.',
      tugasId: [
        'Mengendalikan operasionalisasi harian seluruh divisi pengadaan.',
        'Memantau kepatuhan prosedur regulasi pengadaan barang/jasa.',
        'Menyusun laporan kinerja pengadaan kepada Kepala UKPBJ.'
      ],
      tugasEn: [
        'Direct and coordinate daily operational procurement workflows.',
        'Monitor procedural compliance with government regulations.',
        'Compile periodic performance reports for the Head of UKPBJ.'
      ],
      icon: <FileText className="w-5 h-5 text-[#0B4EA2]" />,
      theme: {
        cardBg: 'bg-sky-50/90 text-[#0B2C5D]',
        border: 'border-[#0B4EA2]/35 hover:border-[#0B4EA2]',
        accentBar: 'bg-[#0B4EA2]',
        iconBg: 'bg-white ring-1 ring-[#0B4EA2]/20',
        iconColor: 'text-[#0B4EA2]',
        badgeBg: 'bg-white',
        badgeText: 'text-[#0B4EA2] border border-[#0B4EA2]/25',
        hoverShadow: 'hover:shadow-lg hover:shadow-blue-900/10'
      }
    },
    sekretariat: {
      id: 'sekretariat',
      titleId: 'Sekretariat Tata Usaha',
      titleEn: 'Administrative Secretariat',
      subtitleId: 'Dukungan Administrasi, Keuangan & Tata Kelola',
      subtitleEn: 'Administrative, Financial & Governance Support',
      roleBadgeId: 'Tata Usaha',
      roleBadgeEn: 'Administration',
      descId: 'Unit pendukung strategis yang mengoordinasikan ketatausahaan, pengelolaan perbendaharaan & anggaran, tata kelola aset BMN, serta kearsipan resmi dokumen pengadaan UKPBJ.',
      descEn: 'Strategic support unit coordinating secretariat affairs, treasury and budget management, state asset (BMN) governance, and official procurement archiving.',
      tugasId: [
        'Dukungan administrasi dan tata kelola keuangan UKPBJ.',
        'Pengelolaan persuratan dan kearsipan dokumen pengadaan.',
        'Pengelolaan dan pertanggungjawaban anggaran operasional.',
        'Pengelolaan persediaan, sarana prasarana, dan aset BMN.',
        'Penyusunan laporan kinerja dan administrasi kegiatan.'
      ],
      tugasEn: [
        'Administrative support and UKPBJ financial governance.',
        'Correspondence and procurement document archiving.',
        'Operational budget management and accountability.',
        'Supplies, office facilities, and BMN asset management.',
        'Performance and administrative activity reporting.'
      ],
      icon: <Users className="w-5 h-5 text-[#0284C7]" />,
      theme: {
        cardBg: 'bg-white text-[#0B2C5D]',
        border: 'border-sky-200/90 hover:border-[#0284C7]',
        accentBar: 'bg-[#0284C7]',
        iconBg: 'bg-sky-50 ring-1 ring-sky-200',
        iconColor: 'text-[#0284C7]',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-[#0B4EA2] border border-sky-200',
        hoverShadow: 'hover:shadow-lg hover:shadow-sky-500/10'
      }
    },
    pengelolaanPbj: {
      id: 'pengelolaanPbj',
      titleId: 'Tim Pengelolaan PBJ',
      titleEn: 'Procurement Management Team',
      subtitleId: 'Manajemen & Pelaksanaan Pemilihan',
      subtitleEn: 'Selection Management & Execution',
      roleBadgeId: 'Pelaksana PBJ',
      roleBadgeEn: 'Procurement',
      descId: 'Divisi pengelola siklus pemilihan penyedia, penjadwalan paket, serta koordinasi teknis pelaksanaan tender/seleksi di lingkungan kementerian.',
      descEn: 'Division managing vendor selection cycles, package scheduling, and technical tender/selection coordination.',
      tugasId: [
        'Penerimaan dan verifikasi berkas permohonan pengadaan.',
        'Pengelolaan dan koordinasi penugasan Pokja Pemilihan.',
        'Pengendalian mutu dan kelancaran pelaksanaan proses pemilihan.',
        'Penjaminan kepatuhan terhadap regulasi dan standar tata kelola pengadaan.',
        'Monitoring dan evaluasi kepatuhan timeline tahapan pemilihan.'
      ],
      tugasEn: [
        'Receiving and verifying procurement package applications.',
        'Managing and coordinating Selection Pokja assignments.',
        'Quality control and supervision of selection process execution.',
        'Ensuring compliance with procurement regulations and governance standards.',
        'Monitoring and evaluating selection timeline milestone compliance.'
      ],
      icon: <Handshake className="w-5 h-5 text-[#0284C7]" />,
      theme: {
        cardBg: 'bg-white text-[#0B2C5D]',
        border: 'border-sky-200/90 hover:border-[#0284C7]',
        accentBar: 'bg-[#0284C7]',
        iconBg: 'bg-sky-50 ring-1 ring-sky-200',
        iconColor: 'text-[#0284C7]',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-[#0B4EA2] border border-sky-200',
        hoverShadow: 'hover:shadow-lg hover:shadow-sky-500/10'
      }
    },
    pokja1: {
      id: 'pokja1',
      titleId: 'Tim POKJA',
      titleEn: 'POKJA Team',
      subtitleId: 'LOAN',
      subtitleEn: 'LOAN',
      roleBadgeId: 'POKJA',
      roleBadgeEn: 'POKJA',
      descId: '',
      descEn: '',
      tugasId: [],
      tugasEn: [],
      clickable: false,
      icon: <FileText className="w-4.5 h-4.5 text-slate-600" />,
      theme: {
        cardBg: 'bg-slate-50/90 text-slate-800',
        border: 'border-slate-200',
        accentBar: 'bg-slate-300',
        iconBg: 'bg-white ring-1 ring-slate-200',
        iconColor: 'text-slate-600',
        badgeBg: 'bg-white',
        badgeText: 'text-slate-600 border border-slate-200',
        hoverShadow: ''
      }
    },
    pokja2: {
      id: 'pokja2',
      titleId: 'Tim POKJA',
      titleEn: 'POKJA Team',
      subtitleId: 'APBN',
      subtitleEn: 'APBN',
      roleBadgeId: 'POKJA',
      roleBadgeEn: 'POKJA',
      descId: '',
      descEn: '',
      tugasId: [],
      tugasEn: [],
      clickable: false,
      icon: <FileText className="w-4.5 h-4.5 text-slate-600" />,
      theme: {
        cardBg: 'bg-slate-50/90 text-slate-800',
        border: 'border-slate-200',
        accentBar: 'bg-slate-300',
        iconBg: 'bg-white ring-1 ring-slate-200',
        iconColor: 'text-slate-600',
        badgeBg: 'bg-white',
        badgeText: 'text-slate-600 border border-slate-200',
        hoverShadow: ''
      }
    },
    kelembagaanSdm: {
      id: 'kelembagaanSdm',
      titleId: 'Tim Kelembagaan & SDM PBJ',
      titleEn: 'Institutional & HR Team',
      subtitleId: 'Tata Kelola, SOP & Pembinaan SDM',
      subtitleEn: 'Governance, SOP & HR Fostering',
      roleBadgeId: 'Kelembagaan & SDM',
      roleBadgeEn: 'Governance & HR',
      descId: 'Divisi penguatan tata kelola kelembagaan pengadaan, standarisasi SOP, pencapaian maturitas UKPBJ, serta pembinaan dan sertifikasi kompetensi SDM pengadaan.',
      descEn: 'Division fostering institutional governance, SOP standardization, UKPBJ maturity advancement, and HR competency certifications.',
      tugasId: [
        'Penguatan kelembagaan UKPBJ.',
        'Pengembangan kapasitas SDM PBJ.'
      ],
      tugasEn: [
        'Strengthening UKPBJ institutional capacity and governance.',
        'Developing PBJ human resource capacity and competence.'
      ],
      icon: <Settings className="w-5 h-5 text-[#0284C7]" />,
      theme: {
        cardBg: 'bg-white text-[#0B2C5D]',
        border: 'border-sky-200/90 hover:border-[#0284C7]',
        accentBar: 'bg-[#0284C7]',
        iconBg: 'bg-sky-50 ring-1 ring-sky-200',
        iconColor: 'text-[#0284C7]',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-[#0B4EA2] border border-sky-200',
        hoverShadow: 'hover:shadow-lg hover:shadow-sky-500/10'
      }
    },
    sdm: {
      id: 'sdm',
      titleId: 'SDM',
      titleEn: 'SDM (HR)',
      subtitleId: 'Kompetensi & Sertifikasi',
      subtitleEn: 'Competency & Training',
      roleBadgeId: 'Sub-Unit',
      roleBadgeEn: 'Sub-Unit',
      descId: 'Sub-unit fokus pembinaan aparatur pengadaan, pemenuhan formasi Pejabat Fungsional PBJ, dan sertifikasi keahlian pengadaan pemerintah.',
      descEn: 'Sub-unit focusing on personnel capacity building, functional procurement career paths, and competency certifications.',
      tugasId: [
        'Pengelolaan database dan profil SDM PBJ.',
        'Pengelolaan administrasi dan pembinaan Jabatan Fungsional (JF) PPBJ.',
        'Pemetaan dan analisis kebutuhan formasi SDM pengadaan.',
        'Monitoring dan evaluasi penugasan JF PPBJ.',
        'Perencanaan program pelatihan, bimtek, dan sertifikasi kompetensi.'
      ],
      tugasEn: [
        'Managing PBJ human resource database and profiles.',
        'Managing administration and career fostering of functional procurement officers (JF PPBJ).',
        'Mapping and analyzing procurement personnel requirements.',
        'Monitoring and evaluating JF PPBJ operational assignments.',
        'Planning training programs, workshops, and competency certifications.'
      ],
      icon: <GraduationCap className="w-4.5 h-4.5 text-slate-600" />,
      theme: {
        cardBg: 'bg-slate-50/90 text-slate-800',
        border: 'border-slate-200 hover:border-[#0284C7]/60',
        accentBar: 'bg-slate-300',
        iconBg: 'bg-white ring-1 ring-slate-200',
        iconColor: 'text-slate-600',
        badgeBg: 'bg-white',
        badgeText: 'text-slate-600 border border-slate-200',
        hoverShadow: 'hover:shadow-md hover:shadow-blue-900/5'
      }
    },
    kelembagaan: {
      id: 'kelembagaan',
      titleId: 'Kelembagaan',
      titleEn: 'Kelembagaan',
      subtitleId: 'Tata Kelola & SOP',
      subtitleEn: 'Governance & SOP',
      roleBadgeId: 'Sub-Unit',
      roleBadgeEn: 'Sub-Unit',
      descId: 'Sub-unit perumusan instrumen kelembagaan, pemenuhan standar LPSE, SOP kerja terintegrasi, dan evaluasi efektivitas organisasi.',
      descEn: 'Sub-unit formulating organizational governance instruments, LPSE standard compliance, and integrated SOPs.',
      tugasId: [
        'Penyusunan dan pembaruan regulasi serta SOP internal.',
        'Pengelolaan data Indeks Tata Kelola Pengadaan (ITKP).',
        'Fasilitasi penyelenggaraan bimtek, workshop, dan sosialisasi.',
        'Penyusunan bahan monitoring dan evaluasi (Monev) berkala.',
        'Pengelolaan komunikasi publik dan media sosial resmi UKPBJ.',
        'Koordinasi audit PBJ, program P3DN, SMAP, dan Clearing House.',
        'Penyusunan laporan kegiatan periodik (bulanan, triwulanan, tahunan).'
      ],
      tugasEn: [
        'Formulating and updating internal regulations and SOPs.',
        'Managing Procurement Governance Index (ITKP) data.',
        'Facilitating technical guidance, workshops, and socialization.',
        'Preparing periodic monitoring and evaluation (Monev) materials.',
        'Managing public communications and official UKPBJ social media.',
        'Coordinating PBJ audits, P3DN programs, SMAP, and Clearing House.',
        'Compiling periodic activity reports (monthly, quarterly, annually).'
      ],
      icon: <Building2 className="w-4.5 h-4.5 text-slate-600" />,
      theme: {
        cardBg: 'bg-slate-50/90 text-slate-800',
        border: 'border-slate-200 hover:border-[#0284C7]/60',
        accentBar: 'bg-slate-300',
        iconBg: 'bg-white ring-1 ring-slate-200',
        iconColor: 'text-slate-600',
        badgeBg: 'bg-white',
        badgeText: 'text-slate-600 border border-slate-200',
        hoverShadow: 'hover:shadow-md hover:shadow-blue-900/5'
      }
    },
    spse: {
      id: 'spse',
      titleId: 'Tim Layanan SPSE',
      titleEn: 'SPSE Service Team',
      subtitleId: 'Sistem LPSE, Server & Helpdesk',
      subtitleEn: 'LPSE System, Server & Helpdesk',
      roleBadgeId: 'Layanan SPSE',
      roleBadgeEn: 'SPSE Services',
      descId: 'Divisi pengelola infrastruktur Sistem Pengadaan Secara Elektronik (SPSE), verifikasi berkas penyedia rekanan, dan layanan konsultasi bantuan pengadaan.',
      descEn: 'Division managing the Electronic Procurement System (SPSE) infrastructure, vendor verification, and helpdesk consultancy.',
      tugasId: [
        'Penjaminan keandalan, keamanan, dan integrasi sistem SPSE dengan aplikasi pendukung.',
        'Penyelenggaraan digitalisasi end-to-end dalam seluruh tahapan proses PBJ.',
        'Pemberian layanan bantuan teknis (helpdesk) dan konsultasi bagi seluruh pengguna sistem pengadaan.'
      ],
      tugasEn: [
        'Ensuring reliability, security, and integration of the SPSE system with supporting applications.',
        'Advancing end-to-end digitalization across all procurement process stages.',
        'Providing technical helpdesk and advisory services for all procurement system users.'
      ],
      icon: <ShieldCheck className="w-5 h-5 text-[#0284C7]" />,
      theme: {
        cardBg: 'bg-white text-[#0B2C5D]',
        border: 'border-sky-200/90 hover:border-[#0284C7]',
        accentBar: 'bg-[#0284C7]',
        iconBg: 'bg-sky-50 ring-1 ring-sky-200',
        iconColor: 'text-[#0284C7]',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-[#0B4EA2] border border-sky-200',
        hoverShadow: 'hover:shadow-lg hover:shadow-sky-500/10'
      }
    }
  };

  const renderCard = (node: NodeItem) => {
    const isClickable = node.clickable !== false;
    const isHovered = hoveredState?.node.id === node.id;

    return (
      <motion.div
        whileHover={isClickable ? { y: -2 } : undefined}
        onMouseEnter={isClickable ? (e) => openNodeDropdown(node, e.currentTarget) : undefined}
        onMouseLeave={isClickable ? scheduleCloseDropdown : undefined}
        onClick={
          isClickable
            ? (e) =>
                isHovered
                  ? setHoveredState(null)
                  : openNodeDropdown(node, e.currentTarget)
            : undefined
        }
        className={`${isClickable ? 'cursor-pointer' : 'cursor-default'} rounded-2xl ${node.theme.cardBg} border ${node.theme.border} ${isClickable ? node.theme.hoverShadow : ''} shadow-2xs transition-all duration-200 relative group overflow-hidden flex flex-col justify-between w-full p-4 sm:p-4.5 min-h-[82px]`}
      >
        {/* Top Accent Strip */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${node.theme.accentBar}`} />

        <div className="flex items-center gap-3.5 pt-0.5">
          {/* Icon */}
          <div className={`rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${isClickable ? 'group-hover:scale-105' : ''} w-10 h-10 ${node.theme.iconBg}`}>
            {node.icon}
          </div>

          {/* Texts */}
          <div className="flex-1 min-w-0">
            <h4 className={`font-bold text-xs sm:text-sm text-slate-800 leading-snug ${isClickable ? 'group-hover:text-primary-blue' : ''} transition-colors`}>
              {trans(node.titleId, node.titleEn)}
            </h4>
            {node.subtitleId && (
              <p className="text-[11px] text-slate-500 font-normal leading-tight mt-1">
                {trans(node.subtitleId, node.subtitleEn || '')}
              </p>
            )}
          </div>

          {/* Dropdown indicator */}
          {isClickable && (
            <div className={`shrink-0 transition-all duration-200 ${isHovered ? 'text-[#0284C7] rotate-180' : 'text-slate-300 group-hover:text-[#0284C7]'}`}>
              <ChevronDown className="w-4 h-4" />
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  // Centered Vertical Minimalist Stack for SDM & Kelembagaan Sub-Cards
  const renderSubCard = (node: NodeItem) => {
    const isClickable = node.clickable !== false;
    const isHovered = hoveredState?.node.id === node.id;

    return (
      <motion.div
        whileHover={isClickable ? { y: -2 } : undefined}
        onMouseEnter={isClickable ? (e) => openNodeDropdown(node, e.currentTarget) : undefined}
        onMouseLeave={isClickable ? scheduleCloseDropdown : undefined}
        onClick={
          isClickable
            ? (e) =>
                isHovered
                  ? setHoveredState(null)
                  : openNodeDropdown(node, e.currentTarget)
            : undefined
        }
        className={`${isClickable ? 'cursor-pointer' : 'cursor-default'} rounded-2xl ${node.theme.cardBg} border ${node.theme.border} ${isClickable ? node.theme.hoverShadow : ''} shadow-2xs transition-all duration-200 relative group overflow-hidden flex flex-col items-center justify-center text-center p-3.5 sm:py-4 min-h-[82px] w-full`}
      >
        {/* Top Accent Strip */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${node.theme.accentBar}`} />

        {/* Centered Icon */}
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 transition-transform duration-200 ${isClickable ? 'group-hover:scale-105' : ''} ${node.theme.iconBg}`}>
          {node.icon}
        </div>

        {/* Centered Title (100% visible, fully spelled out, no ellipsis) */}
        <h5 className={`font-bold text-xs text-slate-800 leading-tight ${isClickable ? 'group-hover:text-primary-blue' : ''} transition-colors`}>
          {trans(node.titleId, node.titleEn)}
        </h5>

        {/* Dropdown indicator */}
        {isClickable && (
          <div className={`absolute top-2.5 right-2.5 transition-all duration-200 ${isHovered ? 'text-[#0284C7] rotate-180' : 'text-slate-300 group-hover:text-[#0284C7]'}`}>
            <ChevronDown className="w-3.5 h-3.5" />
          </div>
        )}
      </motion.div>
    );
  };

  const renderFlowDot = (className = '') => (
    <div className={`w-3.5 h-3.5 rounded-full bg-white ring-1 ring-[#0284C7]/45 shadow-xs flex items-center justify-center shrink-0 ${className}`}>
      <div className="w-2 h-2 rounded-full bg-[#0284C7]" />
    </div>
  );

  const renderFlowVertical = ({
    height = 36,
    showTopDot = true,
    showArrow = true,
  }: {
    height?: number;
    showTopDot?: boolean;
    showArrow?: boolean;
  } = {}) => (
    <div className="flex flex-col items-center">
      {showTopDot && renderFlowDot('-mb-0.5 z-10')}
      <svg width="16" height={height} className="overflow-visible">
        <line
          x1="8"
          y1="2"
          x2="8"
          y2={showArrow ? height - 3 : height}
          stroke="#0284C7"
          strokeWidth="1.75"
          strokeDasharray="7 5"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
        {showArrow && (
          <path
            d={`M 3.5 ${height - 6.5} L 8 ${height - 1.5} L 12.5 ${height - 6.5}`}
            fill="none"
            stroke="#0284C7"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );

  const renderFlowHorizontalSplitBar = () => (
    <div className="w-full flex items-center h-[6px]">
      <svg className="w-1/2 h-full overflow-visible">
        <line
          x1="100%"
          y1="3"
          x2="0%"
          y2="3"
          stroke="#0284C7"
          strokeWidth="1.75"
          strokeDasharray="7 5"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
      </svg>
      <svg className="w-1/2 h-full overflow-visible">
        <line
          x1="0%"
          y1="3"
          x2="100%"
          y2="3"
          stroke="#0284C7"
          strokeWidth="1.75"
          strokeDasharray="7 5"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
      </svg>
    </div>
  );

  return (
    <div ref={wrapperRef} className="w-full flex flex-col items-center relative">
      {/* Flowchart Tree Canvas with ample horizontal breathing room */}
      <div className="w-full overflow-x-auto pb-8 pt-2">
        <div className="min-w-[1060px] max-w-6xl mx-auto flex flex-col items-center px-4">
          
          {/* ============================================================ */}
          {/* LEVEL 1: KEPALA UKPBJ                                        */}
          {/* ============================================================ */}
          <div className="w-full max-w-[380px] sm:max-w-[400px] z-20">
            <motion.div
              whileHover={{ y: -2 }}
              onMouseEnter={(e) => openNodeDropdown(nodes.kepalaUkpbj, e.currentTarget)}
              onMouseLeave={scheduleCloseDropdown}
              onClick={(e) =>
                hoveredState?.node.id === nodes.kepalaUkpbj.id
                  ? setHoveredState(null)
                  : openNodeDropdown(nodes.kepalaUkpbj, e.currentTarget)
              }
              className="cursor-pointer rounded-2xl p-4 sm:p-4.5 bg-gradient-to-r from-[#041424] via-[#0B2C5D] to-[#0B4EA2] text-white shadow-lg shadow-blue-950/20 border-2 border-[#38BDF8]/40 hover:border-[#38BDF8] transition-all duration-200 relative group overflow-hidden"
            >
              {/* Sky-Blue Top Strip */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#0284C7]" />

              <div className="flex items-center justify-between gap-3.5 pt-0.5">
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/10 ring-1 ring-white/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                    {nodes.kepalaUkpbj.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-base tracking-tight text-white leading-tight">
                      {trans(nodes.kepalaUkpbj.titleId, nodes.kepalaUkpbj.titleEn)}
                    </h3>
                    {nodes.kepalaUkpbj.subtitleId && (
                      <p className="text-[11px] text-blue-200/90 font-medium leading-tight mt-1 truncate">
                        {trans(nodes.kepalaUkpbj.subtitleId, nodes.kepalaUkpbj.subtitleEn || '')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Dropdown indicator */}
                <div className={`shrink-0 transition-all duration-200 ${hoveredState?.node.id === nodes.kepalaUkpbj.id ? 'text-[#38BDF8] rotate-180' : 'text-[#38BDF8]/75 group-hover:text-[#38BDF8]'}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* CONNECTOR: Level 1 -> Level 2 */}
          <div className="my-1.5 z-10">
            {renderFlowVertical({ height: 34, showTopDot: true, showArrow: true })}
          </div>

          {/* ============================================================ */}
          {/* LEVEL 2: KEPALA BAGIAN LAYANAN PENGADAAN                     */}
          {/* ============================================================ */}
          <div className="w-full max-w-[440px] z-20">
            {renderCard(nodes.kepalaBagian)}
          </div>

          {/* ============================================================ */}
          {/* CONNECTOR TREE: Level 2 -> Level 3 (4 Columns)               */}
          {/* ============================================================ */}
          <div className="w-full relative mt-1.5 mb-4">
            {/* Center stem down */}
            <div className="flex justify-center">
              {renderFlowVertical({ height: 30, showTopDot: true, showArrow: false })}
            </div>

            {/* Horizontal branch bar across 4 columns (outward flowing dashes) */}
            <div className="mx-[12.5%] relative -mt-[3px]">
              {renderFlowHorizontalSplitBar()}

              {/* Branch 1 -> Sekretariat (0%) */}
              <div className="absolute left-0 top-[3px] -translate-x-1/2 -translate-y-[7px]">
                {renderFlowVertical({ height: 32, showTopDot: true, showArrow: true })}
              </div>

              {/* Branch 2 -> Tim Pengelolaan PBJ (33.33%) */}
              <div className="absolute left-[33.33%] top-[3px] -translate-x-1/2 -translate-y-[7px]">
                {renderFlowVertical({ height: 32, showTopDot: true, showArrow: true })}
              </div>

              {/* Branch 3 -> Tim Kelembagaan & SDM (66.66%) */}
              <div className="absolute left-[66.66%] top-[3px] -translate-x-1/2 -translate-y-[7px]">
                {renderFlowVertical({ height: 32, showTopDot: true, showArrow: true })}
              </div>

              {/* Branch 4 -> Tim Layanan SPSE (100%) */}
              <div className="absolute right-0 top-[3px] translate-x-1/2 -translate-y-[7px]">
                {renderFlowVertical({ height: 32, showTopDot: true, showArrow: true })}
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* LEVEL 3 & 4: 4 COLUMNS                                       */}
          {/* ============================================================ */}
          <div className="grid grid-cols-4 gap-6 lg:gap-7 w-full mt-2 z-10">
            
            {/* ------------------------------------------------------------ */}
            {/* COLUMN 1: Sekretariat Tata Usaha                             */}
            {/* ------------------------------------------------------------ */}
            <div className="flex flex-col">
              <div className="w-full">
                {renderCard(nodes.sekretariat)}
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* COLUMN 2: Tim Pengelolaan PBJ -> Tim POKJA -> Tim POKJA    */}
            {/* ------------------------------------------------------------ */}
            <div className="flex flex-col items-center w-full">
              {/* Top: Tim Pengelolaan PBJ */}
              <div className="w-full">
                {renderCard(nodes.pengelolaanPbj)}
              </div>

              {/* Arrow to Tim POKJA 1 */}
              <div className="my-2">
                {renderFlowVertical({ height: 28, showTopDot: true, showArrow: true })}
              </div>

              {/* Middle: Tim POKJA 1 */}
              <div className="w-full">
                {renderCard(nodes.pokja1)}
              </div>

              {/* Arrow to Tim POKJA 2 */}
              <div className="my-2">
                {renderFlowVertical({ height: 28, showTopDot: true, showArrow: true })}
              </div>

              {/* Bottom: Tim POKJA 2 */}
              <div className="w-full">
                {renderCard(nodes.pokja2)}
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* COLUMN 3: Tim Kelembagaan & SDM -> SDM & Kelembagaan        */}
            {/* ------------------------------------------------------------ */}
            <div className="flex flex-col items-center w-full">
              {/* Top: Tim Kelembagaan dan SDM PBJ */}
              <div className="w-full">
                {renderCard(nodes.kelembagaanSdm)}
              </div>

              {/* Fork branch to SDM and Kelembagaan */}
              <div className="w-full relative mt-1.5 mb-2.5">
                <div className="flex justify-center">
                  {renderFlowVertical({ height: 22, showTopDot: true, showArrow: false })}
                </div>
                {/* Horizontal branch */}
                <div className="mx-[25%] relative -mt-[3px]">
                  {renderFlowHorizontalSplitBar()}
                  {/* Left branch -> SDM */}
                  <div className="absolute left-0 top-[3px] -translate-x-1/2 -translate-y-[7px]">
                    {renderFlowVertical({ height: 22, showTopDot: true, showArrow: true })}
                  </div>
                  {/* Right branch -> Kelembagaan */}
                  <div className="absolute right-0 top-[3px] translate-x-1/2 -translate-y-[7px]">
                    {renderFlowVertical({ height: 22, showTopDot: true, showArrow: true })}
                  </div>
                </div>
              </div>

              {/* Sub-cards: SDM & Kelembagaan (Centered Vertical Minimalist Stack - 100% visible text) */}
              <div className="grid grid-cols-2 gap-3 w-full mt-0.5">
                <div className="w-full">
                  {renderSubCard(nodes.sdm)}
                </div>
                <div className="w-full">
                  {renderSubCard(nodes.kelembagaan)}
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* COLUMN 4: Tim Layanan SPSE                                  */}
            {/* ------------------------------------------------------------ */}
            <div className="flex flex-col">
              <div className="w-full">
                {renderCard(nodes.spse)}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ============================================================ */}
      {/* FLOATING HOVER DROPDOWN POPOVER (NO CLICK NEEDED)            */}
      {/* ============================================================ */}
      <AnimatePresence>
        {hoveredState && (
          <motion.div
            key={hoveredState.node.id}
            initial={{
              opacity: 0,
              y: hoveredState.openUpward ? 8 : -10,
              scaleY: 0.94,
            }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{
              opacity: 0,
              y: hoveredState.openUpward ? 8 : -10,
              scaleY: 0.94,
            }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleCloseDropdown}
            style={{
              left: hoveredState.left,
              top: hoveredState.top,
              transform: hoveredState.openUpward ? 'translateY(-100%)' : undefined,
              transformOrigin: hoveredState.openUpward ? 'bottom center' : 'top center',
            }}
            className="absolute z-50 w-[340px] max-w-[calc(100vw-24px)] rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(11,44,93,0.18)] p-4 sm:p-5 text-left"
          >
            {/* Deskripsi */}
            <div className="mb-3.5">
              <h5 className="text-xs font-extrabold text-[#0B2C5D] mb-1">
                {trans('Deskripsi', 'Description')}
              </h5>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                {trans(hoveredState.node.descId, hoveredState.node.descEn)}
              </p>
            </div>

            {/* Tugas & Fungsi Utama (Compact Pill Tags) */}
            {hoveredState.node.tugasId.length > 0 && (
              <div>
                <h5 className="text-xs font-extrabold text-[#0B2C5D] mb-2">
                  {trans('Tugas & Fungsi Utama', 'Key Duties & Functions')}
                </h5>
                <div className="flex flex-wrap gap-1.5 max-h-44 overflow-y-auto pr-0.5">
                  {hoveredState.node.tugasId.map((tugas, idx) => (
                    <span
                      key={idx}
                      className="inline-block text-[11px] font-medium text-[#0B2C5D] bg-slate-50 border border-slate-200/90 rounded-lg px-2.5 py-1 leading-snug"
                    >
                      {trans(tugas, hoveredState.node.tugasEn[idx])}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
