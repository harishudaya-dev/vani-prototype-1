import React from 'react';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 bg-[#17252A] text-[#FBFCFA] pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705] mb-3">
                Visit Our Campus
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                Vani Vidyalaya
              </h2>

              <div className="space-y-4 text-sm text-[#FBFCFA]/85">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F2B705] shrink-0 mt-1" />
                  <span>
                    No. 12, Vembuliamman Koil Street, K.K. Nagar West, Chennai 600078
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F2B705] shrink-0" />
                  <span>+91 94455 04543 | 044 2364 0445</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F2B705] shrink-0" />
                  <span>admin@vanividyalaya.edu.in</span>
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+West+Chennai+600078"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F2B705] hover:bg-[#FBFCFA] text-[#17252A] text-sm font-bold px-6 py-3 rounded-full transition-colors"
              >
                <span>Get directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden min-h-[300px] border border-white/10">
            <iframe
              title="Vani Vidyalaya Campus Map"
              src="https://www.google.com/maps?q=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+West+Chennai+600078&output=embed"
              className="w-full h-full min-h-[300px] border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Kolam Completion Dot */}
        <div className="flex justify-center -mt-2 mb-6" aria-hidden="true">
          <span className="w-3.5 h-3.5 rounded-full bg-[#F2B705] ring-4 ring-[#17252A]" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBFCFA]/60">
          <p>
            © {new Date().getFullYear()} Vani Vidyalaya Senior Secondary &amp; Junior
            College. All rights reserved.
          </p>
          <p>CBSE Affiliation No. 1930186 | School Code 55133</p>
        </div>
      </div>
    </footer>
  );
}
