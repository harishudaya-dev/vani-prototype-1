import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS, LEADERSHIP_MESSAGE } from '../data/schoolData';

export default function Testimonials() {
  return (
    <section className="pt-8 pb-16 lg:pt-10 lg:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Arch-Framed Chairman's Desk Message */}
        <div className="relative bg-[#FFF7EE] rounded-3xl overflow-hidden mb-20 border border-[#F28C28]/20">
          {/* Left Orange Accent Band */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-1/4 bg-[#F28C28]"
          />

          <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Arch Portrait + Nameplate */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm">
                <div className="rounded-t-full overflow-hidden border-[5px] border-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] aspect-[4/4.5] bg-white">
                  <img
                    src={LEADERSHIP_MESSAGE.image}
                    alt={LEADERSHIP_MESSAGE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="relative -mt-8 mx-4 bg-[#171717] text-white text-center py-2.5 px-5 rounded-xl shadow-lg">
                  <div className="text-base sm:text-lg font-extrabold leading-tight">
                    {LEADERSHIP_MESSAGE.name}
                  </div>
                  <div className="text-xs text-[#F28C28] font-semibold leading-tight mt-0.5">
                    Chairman &amp; Managing Director
                  </div>
                </div>
              </div>
            </div>

            {/* Right Quote & Pills */}
            <div className="lg:col-span-7 relative">
              <Quote
                aria-hidden="true"
                className="hidden sm:block absolute -top-2 right-0 w-14 h-14 text-[#F28C28]/20"
              />
              <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D97719] mb-4">
                <span className="w-6 h-0.5 bg-[#F28C28]" />
                <span>{LEADERSHIP_MESSAGE.eyebrow}</span>
              </div>

              <blockquote className="text-2xl sm:text-3xl font-extrabold text-[#171717] leading-snug mb-5">
                “Education is not merely the pursuit of academic scores; it is the
                quiet sculpting of{' '}
                <span className="bg-[#F28C28]/25 px-1">
                  character, compassion, and resilience.
                </span>
                ”
              </blockquote>

              <p className="text-sm sm:text-base text-[#777777] leading-relaxed mb-7">
                {LEADERSHIP_MESSAGE.subtext}
              </p>

              <div className="pt-5 border-t border-[#F28C28]/20 flex flex-wrap gap-3">
                <span className="px-4 py-1.5 rounded-full border border-[#F28C28] text-xs font-bold text-[#171717] bg-white">
                  Vani Vidyalaya
                </span>
                <span className="px-4 py-1.5 rounded-full border border-[#F28C28] text-xs font-bold text-[#171717] bg-white">
                  Meenakshi Group of Institutions
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-3">
            Parent &amp; Student Stories
          </span>
          <h2 className="reveal-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Voices of Our Community
          </h2>
        </div>

        {/* Continuous Smooth Auto-Scroll Review Marquee */}
        <div className="relative overflow-hidden py-2">
          <div className="animate-marquee flex items-stretch gap-6">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="bg-[#F5F6F8] rounded-2xl p-7 w-[330px] sm:w-[380px] h-[300px] shrink-0 flex flex-col justify-between border border-black/5 whitespace-normal"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#F28C28]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F28C28]" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#F28C28]/40" />
                  </div>
                  <p className="text-[#171717]/85 text-sm sm:text-base leading-relaxed line-clamp-4">
                    “{item.quote}”
                  </p>
                </div>
                <div className="flex items-center gap-3.5 pt-4 border-t border-black/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#171717] truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#777777] truncate">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
