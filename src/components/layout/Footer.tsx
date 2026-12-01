import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Gavel, Globe, Newspaper, Award, ShieldAlert } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative z-30 w-full bg-[#041424] text-white pt-10 sm:pt-12 pb-6 mt-auto overflow-hidden">
      {/* Flat Blue Neon Top Tube */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.9)]"
      />
      {/* Deep Downward-Casting Neon Spotlight Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 sm:h-[420px] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(56, 189, 248, 0.30) 0%, rgba(37, 99, 235, 0.16) 38%, rgba(29, 78, 216, 0.06) 72%, transparent 100%)',
        }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Top Centered Identity (Logo + Description + Contact) */}
        <div className="flex flex-col items-center text-center pb-6 mb-6 border-b border-white/10">
          <Link href="/" className="inline-block mb-3">
            <Image
              src="/logo-ukpbj-kemnaker-putih.png"
              alt="Logo UKPBJ Kemnaker RI"
              width={280}
              height={80}
              className="h-10 sm:h-12 w-auto object-contain drop-shadow-md transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mb-4">
            {t('footer.desc')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-slate-300">
            <a
              href="https://www.google.com/maps?q=-6.237979865344115,106.82988816160317"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors"
              title="Buka Lokasi di Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-gold flex-shrink-0" />
              <span>Gedung B Lantai 3, Jl. Jenderal Gatot Subroto Kav. 51, Jakarta Selatan</span>
            </a>

            <a
              href="tel:021-52921236"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-gold flex-shrink-0" />
              <span>021-52921236</span>
            </a>

            <a
              href="mailto:ukpbj@kemnaker.go.id"
              className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-gold flex-shrink-0" />
              <span>ukpbj@kemnaker.go.id</span>
            </a>
          </div>
        </div>

        {/* Horizontal Compact Middle Row: Layanan (Icon-Only) + Tautan Terkait */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6">
          {/* Layanan (Icon Only) */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
              {t('footer.services')}
            </h3>
            <div className="flex items-center gap-2.5">
              <Link
                href="/monitoring"
                title="Tender & Seleksi"
                aria-label="Tender & Seleksi"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white hover:text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all duration-200"
              >
                <Gavel className="w-4 h-4" />
              </Link>
              <Link
                href="/layanan"
                title="LPSE Kemnaker"
                aria-label="LPSE Kemnaker"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white hover:text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all duration-200"
              >
                <Globe className="w-4 h-4" />
              </Link>
              <Link
                href="/berita"
                title="Layanan Berita PBJ"
                aria-label="Layanan Berita PBJ"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white hover:text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all duration-200"
              >
                <Newspaper className="w-4 h-4" />
              </Link>
              <Link
                href="/informasi/sertifikat-pbj"
                title="Sertifikasi & Bimtek"
                aria-label="Sertifikasi & Bimtek"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white hover:text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all duration-200"
              >
                <Award className="w-4 h-4" />
              </Link>
              <Link
                href="/layanan"
                title="Layanan Pengaduan"
                aria-label="Layanan Pengaduan"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white hover:text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 flex items-center justify-center transition-all duration-200"
              >
                <ShieldAlert className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Tautan Terkait (Compact Brand Logos Row) */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
              {t('footer.links')}
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <a
                href="https://kemnaker.go.id"
                target="_blank"
                rel="noopener noreferrer"
                title="Kementerian Ketenagakerjaan RI"
                aria-label="Kementerian Ketenagakerjaan RI"
                className="flex items-center gap-1.5 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src="/logo-kemnaker.png"
                  alt="Logo Kemnaker RI"
                  width={26}
                  height={26}
                  unoptimized
                  className="h-7 w-auto object-contain brightness-0 invert"
                />
                <span className="text-[11px] font-extrabold tracking-wide text-white">
                  KEMNAKER
                </span>
              </a>

              <a
                href="https://lkpp.go.id"
                target="_blank"
                rel="noopener noreferrer"
                title="LKPP RI"
                aria-label="LKPP RI"
                className="flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src="/logos/lkpp.png"
                  alt="Logo LKPP RI"
                  width={100}
                  height={36}
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
              </a>

              <a
                href="https://inaproc.id"
                target="_blank"
                rel="noopener noreferrer"
                title="INAPROC"
                aria-label="INAPROC"
                className="h-8 w-8 rounded-md overflow-hidden flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src="/logos/inaproc.png"
                  alt="Logo INAPROC"
                  width={32}
                  height={32}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </a>

              <a
                href="https://spse.kemnaker.go.id"
                target="_blank"
                rel="noopener noreferrer"
                title="SPSE / LPSE Kemnaker"
                aria-label="SPSE / LPSE Kemnaker"
                className="flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src="/logos/lpse.png"
                  alt="Logo LPSE / SPSE Kemnaker"
                  width={84}
                  height={34}
                  unoptimized
                  className="h-7 w-auto object-contain"
                />
              </a>

              <a
                href="https://katalog.inaproc.id/"
                target="_blank"
                rel="noopener noreferrer"
                title="E-Katalog LKPP"
                aria-label="E-Katalog LKPP"
                className="flex items-center justify-center opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src="/logos/ekatalog.png"
                  alt="Logo e-Katalog LKPP"
                  width={48}
                  height={36}
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright + White Social Logos */}
        <div className="pt-5 sm:pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] sm:text-xs text-slate-400">
          <p className="text-center sm:text-left">
            {t('footer.rights')}
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/628988180009"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Helpdesk UKPBJ Kemnaker RI"
              title="WhatsApp Helpdesk"
              className="text-white hover:text-[#38BDF8] transition-colors"
            >
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.703.797 1.984.938.281.141.469.219.531.344.078.125.078.734-.172 1.438z" />
              </svg>
            </a>

            <a
              href="https://instagram.com/kemnaker"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Kemnaker RI"
              title="Instagram"
              className="text-white hover:text-[#38BDF8] transition-colors"
            >
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://x.com/KemnakerRI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter Kemnaker RI"
              title="Twitter / X"
              className="text-white hover:text-[#38BDF8] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@KemnakerRI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Kemnaker RI"
              title="YouTube"
              className="text-white hover:text-[#38BDF8] transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
