import React from 'react';
import { BRAND } from '../data/schoolData';

export default function FindCampus() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#FFF7EE]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Find Our Campus
          </h2>
          <p className="text-[#777777] mt-2 text-sm sm:text-base">
            We welcome parents and prospective students to visit our campus and
            experience our learning environment firsthand.
          </p>
        </div>

        {/* Full-Width Map */}
        <div className="rounded-3xl overflow-hidden border border-black/10 shadow-[0_16px_40px_rgba(0,0,0,0.06)] mb-6 bg-white">
          <iframe
            title="Vani Vidyalaya Campus Map"
            src="https://www.google.com/maps?q=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+Chennai&output=embed"
            className="w-full h-[340px] sm:h-[400px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Ticket-Style Contact Bar */}
        <div className="relative rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_45px_rgba(0,0,0,0.08)]">
          {/* Left Dark Info Grid */}
          <div className="lg:col-span-9 bg-[#171717] text-white p-7 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <div className="text-xs font-bold text-[#F28C28] mb-1">
                Campus address
              </div>
              <div className="text-sm sm:text-base font-bold leading-snug">
                {BRAND.address}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#F28C28] mb-1">Phone</div>
              <div className="text-sm sm:text-base font-bold leading-snug">
                {BRAND.phone}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#F28C28] mb-1">Email</div>
              <div className="text-sm sm:text-base font-bold">{BRAND.email}</div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#F28C28] mb-1">
                Office hours
              </div>
              <div className="text-sm sm:text-base font-bold">{BRAND.timings}</div>
            </div>
          </div>

          {/* Right Orange Ticket Stub */}
          <div className="lg:col-span-3 bg-[#F28C28] text-[#171717] p-7 sm:p-10 flex flex-col items-center justify-center text-center relative lg:border-l-2 lg:border-dashed lg:border-[#FFF7EE]">
            {/* Ticket Notches */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -top-3 -left-3 w-6 h-6 rounded-full bg-[#FFF7EE]"
            />
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-[#FFF7EE]"
            />

            <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">Visit Us</h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#171717] hover:bg-white text-white hover:text-[#171717] text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
