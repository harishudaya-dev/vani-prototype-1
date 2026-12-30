import React from 'react';
import { BRAND, NAV_ITEMS } from '../data/schoolData';
import footerLogo from '../assets/footer-logo.webp';

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-white pt-16 pb-28 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="inline-block bg-gradient-to-br from-[#FFF3E6] to-[#FFE5C8] rounded-2xl px-4 py-3 mb-5 border border-[#F28C28]/25">
              <img
                src={footerLogo}
                alt={BRAND.name}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm mb-6">
              {BRAND.name} — {BRAND.subtitle}. Empowering students with academic
              excellence, strong moral values, and holistic life skills for over 25
              years.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/vanividyalayaseniorsecondaryjuniorcollege/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H8v3h2.7v8h2.8Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/vanividyalaya_kknagar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@VaniVidyalayakknagar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/109886369/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM5 10h3.8v10H5V10Zm6.2 0h3.6v1.4h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.6V20H19v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V20h-3.8V10Z" />
                </svg>
              </a>
              <a
                href="https://wa.me/+918925977092"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.1-1.1-.3-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4 0-1.6.8-2.4 1.1-2.7.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.4.4-.2.8.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.6.1.8-.1.2-.2 1-1.1 1.2-1.5.3-.4.5-.3.9-.2.4.1 2.3 1.1 2.7 1.3.4.2.6.3.7.5.1.2.1.9-.1 1.6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/65">
              {[
                'Home',
                'About Us',
                'Academics',
                'Blog',
                'Admission',
                'Grievance',
                'Clobas',
                'Mandatory Disclosure',
              ].map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>

          {/* Important Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Admissions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
                <a href="#admissions" className="hover:text-[#F28C28] transition-colors">
                  Enquiry Form
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#F28C28] transition-colors">
                  Curriculum
                </a>
              </li>
              <li>
                <a href="#campus-life" className="hover:text-[#F28C28] transition-colors">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#group-schools" className="hover:text-[#F28C28] transition-colors">
                  Meenakshi Group
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Info
            </h4>
            <div className="space-y-3 text-sm text-white/65">
              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=No.12,+Vembuliamman+Koil+St,+K.K+Nagar+West,+Chennai-78"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F28C28] transition-colors"
                >
                  {BRAND.address}
                </a>
              </p>
              <p>
                <a
                  href="tel:+919445504543"
                  className="text-white font-medium hover:text-[#F28C28] transition-colors"
                >
                  {BRAND.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#F28C28] transition-colors"
                >
                  {BRAND.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.affiliation}</p>
        </div>
      </div>
    </footer>
  );
}
