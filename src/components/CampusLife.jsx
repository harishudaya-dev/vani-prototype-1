import React, { useState } from 'react';
import { CAMPUS_FACILITIES } from '../data/schoolData';

export default function CampusLife() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAMPUS_FACILITIES[activeIdx];
  const leftItems = CAMPUS_FACILITIES.slice(0, 3);
  const rightItems = CAMPUS_FACILITIES.slice(3, 6);

  return (
    <section id="campus-life" className="py-16 lg:py-20 bg-[#FFF7EE]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Campus Life
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Purpose-built laboratories, libraries, and sports arenas that turn
            everyday curiosity into hands-on mastery.
          </p>
        </div>

        {/* 3-Column Symmetric Layout (Side Boxes Aligned Top-to-Bottom with Center Image) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 3 Items (01 - 03) */}
          <div className="lg:col-span-3 grid grid-rows-3 gap-4">
            {leftItems.map((item, i) => {
              const idx = i;
              const isActive = idx === activeIdx;
              return (
                <div key={item.title} className="relative flex items-center h-full">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full h-full text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-center ${
                      isActive
                        ? 'bg-[#F28C28] text-white border-[#F28C28] shadow-md'
                        : 'bg-white text-[#171717] border-[#F28C28]/60 hover:border-[#F28C28]'
                    }`}
                  >
                    <div
                      className={`text-lg font-extrabold mb-1 ${
                        isActive ? 'text-white' : 'text-[#F28C28]'
                      }`}
                    >
                      0{idx + 1}
                    </div>
                    <div className="text-sm font-extrabold leading-snug">
                      {item.title}
                    </div>
                  </button>
                  <span className="hidden lg:block w-6 h-0.5 bg-[#F28C28] shrink-0" />
                </div>
              );
            })}
          </div>

          {/* Center Photo */}
          <div className="lg:col-span-6">
            <div className="w-full h-[280px] sm:h-[340px] lg:h-[360px] rounded-3xl overflow-hidden bg-[#171717] shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>
          </div>

          {/* Right 3 Items (04 - 06) */}
          <div className="lg:col-span-3 grid grid-rows-3 gap-4">
            {rightItems.map((item, i) => {
              const idx = i + 3;
              const isActive = idx === activeIdx;
              return (
                <div key={item.title} className="relative flex items-center h-full">
                  <span className="hidden lg:block w-6 h-0.5 bg-[#F28C28] shrink-0" />
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full h-full text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-center ${
                      isActive
                        ? 'bg-[#F28C28] text-white border-[#F28C28] shadow-md'
                        : 'bg-white text-[#171717] border-[#F28C28]/60 hover:border-[#F28C28]'
                    }`}
                  >
                    <div
                      className={`text-lg font-extrabold mb-1 ${
                        isActive ? 'text-white' : 'text-[#F28C28]'
                      }`}
                    >
                      0{idx + 1}
                    </div>
                    <div className="text-sm font-extrabold leading-snug">
                      {item.title}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dark Caption Pill Below Center Image */}
        <div className="mt-5 flex justify-center">
          <div className="bg-[#171717] text-white text-xs sm:text-sm font-medium px-6 py-3.5 rounded-2xl text-center max-w-lg w-full shadow-md">
            {current.description}
          </div>
        </div>
      </div>
    </section>
  );
}
