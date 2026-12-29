import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../data/schoolData';

export default function FindCampus() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-black/5 shadow-[0_16px_40px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-3">
                Visit Us
              </span>
              <h2 className="reveal-heading text-3xl sm:text-4xl font-extrabold text-[#171717] mb-4">
                Find Our Campus
              </h2>
              <p className="text-[#777777] text-sm sm:text-base mb-8">
                We welcome parents and prospective students to visit our campus and
                experience our learning environment firsthand.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Campus Address
                    </div>
                    <div className="text-sm font-semibold text-[#171717] mt-0.5">
                      {BRAND.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-[#171717] mt-0.5">
                      {BRAND.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-[#171717] mt-0.5">
                      {BRAND.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                      Office Hours
                    </div>
                    <div className="text-sm font-semibold text-[#171717] mt-0.5">
                      {BRAND.timings}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-black/5 shadow-[0_16px_40px_rgba(0,0,0,0.05)] min-h-[380px] bg-white">
            <iframe
              title="Vani Vidyalaya Campus Map"
              src="https://www.google.com/maps?q=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+Chennai&output=embed"
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
