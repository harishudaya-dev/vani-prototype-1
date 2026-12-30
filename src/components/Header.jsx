import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/schoolData';
import mgiNavLogo from '../assets/mgi-nav-logo.webp';

const STATIC_NAV_LABELS = [
  { label: 'Home' },
  { label: 'About Us' },
  { label: 'Academics' },
  { label: 'Admission' },
  { label: 'Grievance' },
  { label: 'Clobas', hasChevron: true },
  { label: 'Mandatory Disclosure' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Info Bar */}
      <div
        className={`bg-gradient-to-r from-[#FFF3E6] to-[#FFE5C8] text-[#171717] border-b border-[#F28C28]/20 text-xs transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100 py-2'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <a
            href="tel:+919445504543"
            className="flex items-center gap-1.5 hover:text-[#D97719] font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#F28C28]" />
            <span>{BRAND.phone}</span>
          </a>

          <span className="hidden sm:inline-block h-3.5 w-px bg-[#171717]/25" aria-hidden="true" />

          <a
            href={`mailto:${BRAND.email}`}
            className="hidden sm:flex items-center gap-1.5 hover:text-[#D97719] font-semibold transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
            <span>{BRAND.email}</span>
          </a>

          <span className="hidden md:inline-block h-3.5 w-px bg-[#171717]/25" aria-hidden="true" />

          <div className="hidden md:block text-[#171717]/80 font-semibold">
            {BRAND.affiliation}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.06)] py-3.5'
            : 'bg-white/95 backdrop-blur-sm py-5 border-b border-black/5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Vani Vidyalaya Logo */}
          <a href="#hero" className="flex items-center group shrink-0">
            <img
              src={BRAND.logoMain}
              alt={BRAND.name}
              className="h-14 sm:h-16 lg:h-[68px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          {/* Desktop Links (Plain Text Only, Non-Clickable) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            {STATIC_NAV_LABELS.map((item) => (
              <span
                key={item.label}
                className="px-2.5 xl:px-3 py-2 text-sm xl:text-[15px] font-bold text-[#171717] flex items-center gap-1 whitespace-nowrap select-none cursor-default"
              >
                {item.label}
                {item.hasChevron && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
              </span>
            ))}
          </div>

          {/* Right: Meenakshi Group Logo & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#group-schools" className="hidden lg:block shrink-0">
              <img
                src={mgiNavLogo}
                alt="Meenakshi Group of Institutions"
                className="h-16 xl:h-[74px] w-auto object-contain"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg text-[#171717] hover:bg-[#F5F6F8] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-black/5 px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {STATIC_NAV_LABELS.map((item) => (
              <div
                key={item.label}
                className="px-3 py-2.5 text-base font-semibold text-[#171717] flex items-center gap-1"
              >
                <span>{item.label}</span>
                {item.hasChevron && <ChevronDown className="w-4 h-4 opacity-70" />}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Scrolling Admissions 2027-2028 Ticker */}
      <a
        href="#admissions"
        className="block bg-[#F28C28] text-white py-2 overflow-hidden border-b border-[#D97719]/40 shadow-sm"
      >
        <div className="animate-marquee flex items-center gap-10 text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap">
          <span>★ Admissions Open 2027–2028 (Pre-KG to Grade IX &amp; Grade XI)</span>
          <span>•</span>
          <span>CBSE Senior Secondary &amp; Junior College • K.K. Nagar, Chennai</span>
          <span>•</span>
          <span>100% Board Exam Achievement • Top Score 491/500</span>
          <span>•</span>
          <span>Apply Now for 2027–2028 Academic Year</span>
          <span>•</span>
          <span>★ Admissions Open 2027–2028 (Pre-KG to Grade IX &amp; Grade XI)</span>
          <span>•</span>
          <span>CBSE Senior Secondary &amp; Junior College • K.K. Nagar, Chennai</span>
          <span>•</span>
          <span>100% Board Exam Achievement • Top Score 491/500</span>
          <span>•</span>
          <span>Apply Now for 2027–2028 Academic Year</span>
          <span>•</span>
        </div>
      </a>
    </header>
  );
}
