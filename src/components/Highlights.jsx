import React from 'react';
import { HIGHLIGHTS } from '../data/schoolData';

export default function Highlights() {
  return (
    <section className="bg-[#FFF7EE] border-y border-[#F28C28]/25 py-12 lg:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#171717]/15">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className="lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#F28C28]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                  0{idx + 1} • {item.label}
                </span>
              </div>

              <div className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-[#171717] tracking-tight leading-none">
                <span className="stat-number" data-target={item.value}>
                  {item.value}
                </span>
                <span className="text-[#F28C28]">{item.suffix}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#777777] mt-2.5 font-medium">
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
