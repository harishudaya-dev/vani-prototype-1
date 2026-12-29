import React from 'react';
import { HAPPENINGS } from '../data/schoolData';

export default function Happenings() {
  const topRow = [HAPPENINGS[0], HAPPENINGS[2], HAPPENINGS[4]];
  const bottomRow = [HAPPENINGS[1], HAPPENINGS[3], HAPPENINGS[5]];

  return (
    <section id="happenings" className="pt-14 pb-10 lg:pt-16 lg:pb-12 bg-[#FFFDF9] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Latest Updates
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Celebrations, competitions, and milestones that bring our vibrant
            school community together.
          </p>
        </div>

        {/* Top Row (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:pr-24">
          {topRow.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <article className="w-full bg-white rounded-2xl overflow-hidden border border-[#F28C28]/25 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F28C28]">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#171717] mt-1 mb-3">
                    {item.title}
                  </h3>
                  <a
                    href="#admissions"
                    className="text-xs font-bold text-[#F28C28] hover:underline"
                  >
                    Read More
                  </a>
                </div>
              </article>
              <div className="hidden md:block w-0.5 h-8 bg-[#F28C28]" />
            </div>
          ))}
        </div>

        {/* Horizontal Orange Timeline */}
        <div className="hidden md:flex items-center justify-around relative my-0">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#F28C28]" />
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className="relative z-10 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-[#F28C28]"
            />
          ))}
        </div>

        {/* Bottom Row (3 Staggered Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:pl-24 mt-6 md:mt-0">
          {bottomRow.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="hidden md:block w-0.5 h-8 bg-[#F28C28]" />
              <article className="w-full bg-white rounded-2xl overflow-hidden border border-[#F28C28]/25 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F28C28]">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#171717] mt-1 mb-3">
                    {item.title}
                  </h3>
                  <a
                    href="#admissions"
                    className="text-xs font-bold text-[#F28C28] hover:underline"
                  >
                    Read More
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
