import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { Check, ArrowUpRight } from 'lucide-react';
import { PROGRAMS } from '../data/schoolData';

export default function Programs() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const panelRef = useRef(null);

  const handleSelect = (idx) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
    }
  };

  const activeProgram = PROGRAMS[selectedIdx];

  return (
    <section id="programs" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Horizontal Pill Selector */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
            Academic Pathways
          </span>
          <h2 className="reveal-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] leading-tight mb-6">
            Programs Offered
          </h2>

          {/* Centered Horizontal Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {PROGRAMS.map((prog, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 border ${
                    isActive
                      ? 'bg-[#F28C28] text-white border-[#F28C28] shadow-[0_8px_22px_rgba(242,140,40,0.3)]'
                      : 'bg-[#F5F6F8] text-[#171717] border-black/5 hover:border-[#F28C28]/40'
                  }`}
                >
                  <span className="opacity-65 mr-1.5">0{idx + 1}</span>
                  {prog.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Light Orange Editorial Showcase */}
        <div
          ref={panelRef}
          className="bg-[#FFF3E6] text-[#171717] rounded-3xl overflow-hidden border border-[#F28C28]/20 shadow-[0_24px_60px_rgba(242,140,40,0.12)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Image */}
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[460px]">
            <img
              src={activeProgram.image}
              alt={activeProgram.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md text-[#171717] text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md">
              {activeProgram.grades}
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97719] mb-3">
                Programme 0{selectedIdx + 1} • {activeProgram.grades}
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] mb-4">
                {activeProgram.title}
              </h3>
              <p className="text-[#4A4A4A] text-base leading-relaxed mb-8">
                {activeProgram.summary}
              </p>

              <div className="space-y-3.5 mb-10">
                {activeProgram.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#F28C28]/20 text-[#D97719] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-[#171717] font-medium">
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <a
                href="#admissions"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-[#171717] text-[#171717] hover:text-white text-sm font-bold px-7 py-3.5 rounded-full transition-colors duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-black/5"
              >
                <span>Enquire for {activeProgram.title}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
