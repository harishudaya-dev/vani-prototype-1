import React from 'react';
import { Award, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { HIGHLIGHTS } from '../data/schoolData';

const ICONS = [Award, GraduationCap, BookOpen, Sparkles];

const CARD_STYLES = [
  'bg-[#171717] text-white border-[#171717]',
  'bg-[#F28C28] text-white border-[#F28C28]',
  'bg-[#F5F6F8] text-[#171717] border-black/5',
  'bg-white text-[#171717] border-black/10 shadow-[0_14px_35px_rgba(0,0,0,0.05)]',
];

export default function Highlights() {
  return (
    <section className="relative z-20 -mt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isDark = idx === 0;
            const isOrange = idx === 1;

            return (
              <div
                key={item.label}
                className={`stat-card group rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1.5 ${CARD_STYLES[idx % CARD_STYLES.length]}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      isDark
                        ? 'bg-white/10 text-[#F28C28]'
                        : isOrange
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F28C28]/12 text-[#F28C28]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold tracking-widest ${
                      isDark || isOrange ? 'text-white/45' : 'text-[#777777]/60'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="text-4xl sm:text-[42px] font-extrabold tracking-tight leading-none mb-2">
                  <span className="stat-number" data-target={item.value}>
                    {item.value}
                  </span>
                  <span
                    className={
                      isDark
                        ? 'text-[#F28C28]'
                        : isOrange
                        ? 'text-white/90'
                        : 'text-[#F28C28]'
                    }
                  >
                    {item.suffix}
                  </span>
                </div>

                <div className="text-sm font-bold mt-2">{item.label}</div>
                <div
                  className={`text-xs mt-1 ${
                    isDark || isOrange ? 'text-white/75' : 'text-[#777777]'
                  }`}
                >
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
