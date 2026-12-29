import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/schoolData';
import mgiNavLogo from '../assets/mgi-nav-logo.webp';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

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
            href="tel:+914423661117"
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

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative shrink-0"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className="px-2.5 xl:px-3.5 py-2 text-sm xl:text-[15px] font-bold text-[#171717] hover:text-[#F28C28] transition-colors flex items-center gap-1 rounded-lg whitespace-nowrap"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                </a>

                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-2 w-56">
                    <div className="bg-white rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.1)] border border-black/5 py-2">
                      {item.children.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-[#171717]/80 hover:text-[#F28C28] hover:bg-[#F5F6F8] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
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
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-base font-semibold text-[#171717] hover:text-[#F28C28] rounded-lg"
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="pl-4 space-y-1 border-l border-black/10 ml-3">
                    {item.children.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-1.5 text-sm text-[#777777] hover:text-[#F28C28]"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3">
              <a
                href="#admissions"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-[#F28C28] text-white font-semibold py-3 rounded-full"
              >
                Admissions 2027–28
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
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
