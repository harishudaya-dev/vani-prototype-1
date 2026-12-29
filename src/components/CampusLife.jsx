import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAMPUS_FACILITIES } from '../data/schoolData';

export default function CampusLife() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAMPUS_FACILITIES[activeIdx];

  return (
    <section id="campus-life" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
            Infrastructure &amp; Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Campus Life
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Purpose-built laboratories, libraries, and sports arenas that turn
            everyday curiosity into hands-on mastery.
          </p>
        </div>

        {/* Editorial Split Index (No Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Interactive Hairline List */}
          <div className="lg:col-span-5 divide-y divide-black/10 border-y border-black/10">
            {CAMPUS_FACILITIES.map((facility, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={facility.title}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`text-xs font-bold tracking-widest transition-colors ${
                        isActive ? 'text-[#F28C28]' : 'text-[#777777]/60'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3
                        className={`text-lg sm:text-xl font-bold transition-colors ${
                          isActive
                            ? 'text-[#F28C28]'
                            : 'text-[#171717] group-hover:text-[#F28C28]'
                        }`}
                      >
                        {facility.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#777777] mt-0.5 line-clamp-1">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'text-[#F28C28] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#777777]/40 group-hover:text-[#F28C28]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Large Editorial Photo Stage */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#171717] shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F28C28] bg-white/10 backdrop-blur-md px-3 py-1 rounded-full mb-2.5">
                  {current.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-white/80 mt-1.5 max-w-xl">
                  {current.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
