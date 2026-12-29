import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS, LEADERSHIP_MESSAGE } from '../data/schoolData';

export default function Testimonials() {
  return (
    <section className="pt-8 pb-16 lg:pt-10 lg:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hanging Envelope-Style Educational Leadership Message */}
        <div className="relative pt-14 max-w-5xl mx-auto mb-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20">
            <div className="w-4 h-4 rounded-full bg-[#171717] ring-4 ring-[#F28C28]/30 shadow-md" />
            <svg
              width="260"
              height="56"
              viewBox="0 0 260 56"
              fill="none"
              className="-mt-1"
              aria-hidden="true"
            >
              <line
                x1="130"
                y1="0"
                x2="18"
                y2="56"
                stroke="#C9A27E"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="130"
                y1="0"
                x2="242"
                y2="56"
                stroke="#C9A27E"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="relative bg-[#FFFDF9] rounded-3xl border border-[#F28C28]/25 shadow-[0_26px_65px_rgba(23,23,23,0.12)] overflow-hidden transition-transform duration-500 hover:-translate-y-1">
            <div className="h-2 w-full bg-gradient-to-r from-[#F28C28] via-[#F7B267] to-[#F28C28]" />
            <div className="hidden sm:flex items-center justify-center absolute top-6 right-8 w-12 h-12 rounded-full bg-[#F28C28]/12 border border-[#F28C28]/30 text-[#F28C28]">
              <Quote className="w-5 h-5" />
            </div>

            <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border-4 border-white shadow-[0_14px_35px_rgba(0,0,0,0.1)] aspect-[4/3] lg:aspect-[4/4]">
                  <img
                    src={LEADERSHIP_MESSAGE.image}
                    alt={LEADERSHIP_MESSAGE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28] bg-[#FFF3E6] px-3.5 py-1 rounded-full mb-4">
                  {LEADERSHIP_MESSAGE.eyebrow}
                </span>
                <blockquote className="text-lg sm:text-2xl font-semibold leading-relaxed text-[#171717] mb-4">
                  “{LEADERSHIP_MESSAGE.quote}”
                </blockquote>
                <p className="text-sm sm:text-base text-[#777777] leading-relaxed mb-7">
                  {LEADERSHIP_MESSAGE.subtext}
                </p>
                <div className="pt-5 border-t border-black/10">
                  <div className="text-lg font-extrabold text-[#171717]">
                    {LEADERSHIP_MESSAGE.name}
                  </div>
                  <div className="text-sm text-[#D97719] font-semibold mt-0.5">
                    {LEADERSHIP_MESSAGE.role}
                  </div>
                </div>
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
