import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  { label: '01. Hero', href: '#hero' },
  { label: '02. Facts', href: '#facts' },
  { label: '03. Story', href: '#about' },
  { label: '04. Programs', href: '#programs' },
  { label: '05. Trustees', href: '#trustees' },
  { label: '06. Chairman', href: '#chairman' },
  { label: '07. Campus', href: '#campus' },
  { label: '08. Events', href: '#news' },
  { label: '09. Gallery', href: '#gallery' },
  { label: '10. Admissions', href: '#admissions' },
  { label: '11. Contact', href: '#footer' },
];

export default function LeftRail() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Fixed Left Vertical Rail */}
      <aside
        aria-label="Primary Vertical Navigation"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 w-56 z-50 bg-[#FBFCFA] border-r-2 border-[#0F4C5C] flex-col justify-between p-6"
      >
        <a href="#hero" className="block">
          <img
            src="/img/newlogo.webp"
            alt="Vani Vidyalaya"
            className="w-full h-auto object-contain"
          />
        </a>

        <nav className="space-y-1.5 my-auto">
          {LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block py-1 text-xs font-bold uppercase tracking-wider text-[#17252A] hover:text-[#B3254A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="text-[11px] font-bold text-[#0F4C5C] border-t border-[#0F4C5C]/20 pt-3">
          CBSE 1930186
        </div>
      </aside>

      {/* Mobile Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FBFCFA] border-t-2 border-[#0F4C5C] px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <img
            src="/img/newlogo.webp"
            alt="Vani Vidyalaya"
            className="h-9 w-auto object-contain"
          />
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open full-screen menu"
          className="bg-[#0F4C5C] text-[#FBFCFA] px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
        >
          <Menu className="w-4 h-4" />
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 bg-[#0F4C5C] text-[#FBFCFA] p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
                Vani Vidyalaya
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 bg-[#FBFCFA] text-[#17252A]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="grid grid-cols-2 gap-4 my-auto">
              {LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-bold hover:text-[#F2B705]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="text-xs text-[#FBFCFA]/75">
              K.K. Nagar West, Chennai 600078
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
