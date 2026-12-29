'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const LEFT_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Campus', href: '#campus-life' },
];

const RIGHT_LINKS = [
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'top-3 px-4 sm:px-6' : 'top-0 px-0'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl rounded-full bg-[#FBFCFA]/95 backdrop-blur-md shadow-[0_12px_35px_rgba(23,37,42,0.1)] border border-[#0F4C5C]/15 px-5 py-2.5'
              : 'max-w-[1400px] bg-[#FBFCFA]/90 backdrop-blur-sm border-b border-[#0F4C5C]/10 px-4 sm:px-8 py-4'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Left Split Menu */}
            <div className="hidden lg:flex items-center gap-6">
              {LEFT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-semibold text-[#17252A] hover:text-[#0F4C5C] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Centred Logo */}
            <a
              href="#hero"
              className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C] rounded-lg"
            >
              <img
                src="/img/newlogo.webp"
                alt="Vani Vidyalaya Senior Secondary & Junior College"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-9 sm:h-10' : 'h-12 sm:h-14'
                }`}
              />
            </a>

            {/* Right Split Menu + CTA */}
            <div className="hidden lg:flex items-center gap-6">
              {RIGHT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-semibold text-[#17252A] hover:text-[#0F4C5C] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#admissions"
                className="inline-flex items-center gap-1.5 bg-[#0F4C5C] hover:bg-[#17252A] text-[#FBFCFA] text-xs font-bold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                <span>Apply for 2027–28</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F2B705]" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open full-screen menu"
              className="lg:hidden p-2 rounded-full text-[#17252A] hover:bg-[#0F4C5C]/10 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F4C5C] text-[#FBFCFA] flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
                Vani Vidyalaya
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-5 my-auto">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-bold hover:text-[#F2B705] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="#admissions"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#17252A] font-bold py-4 rounded-full text-base"
            >
              <span>Apply for 2027–28</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
