import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { PROGRAMS } from '../data/schoolData';

const SPINE_STYLES = [
  { bg: 'bg-[#FFF3E6]', text: 'text-[#171717]', line: 'border-[#171717]/40', height: 'lg:h-[340px]' },
  { bg: 'bg-[#F28C28]', text: 'text-[#171717]', line: 'border-[#171717]/40', height: 'lg:h-[325px]' },
  { bg: 'bg-[#171717]', text: 'text-white', line: 'border-white/40', height: 'lg:h-[355px]' },
  { bg: 'bg-[#B8571C]', text: 'text-white', line: 'border-white/40', height: 'lg:h-[310px]' },
];

export default function Programs() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const openBookRef = useRef(null);

  const handleSelect = (idx) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
    if (openBookRef.current) {
      gsap.fromTo(
        openBookRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  };

  const activeProgram = PROGRAMS[selectedIdx];
  const standingBooks = PROGRAMS.map((p, idx) => ({ ...p, idx })).filter(
    (p) => p.idx !== selectedIdx
  );

  return (
    <section id="programs" className="py-10 lg:py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] leading-tight">
            Programs Offered
          </h2>
          <p className="text-[#777777] mt-1 text-sm">
            Pick a book to open a chapter of school life
          </p>
        </div>

        {/* Bookshelf Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* Left: Opened Book */}
          <div ref={openBookRef} className="lg:col-span-7 bg-[#FFF3E6] overflow-hidden">
            <div className="h-52 sm:h-60 overflow-hidden">
              <img
                src={activeProgram.image}
                alt={activeProgram.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#D97719] mb-1.5">
                {activeProgram.grades}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] mb-4">
                {activeProgram.title}
              </h3>

              <ul className="space-y-2 mb-5">
                {activeProgram.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#171717]/85">
                    <span className="w-2 h-2 rounded-full bg-[#F28C28] shrink-0 mt-1.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end">
                <a
                  href="#admissions"
                  className="text-xs sm:text-sm font-bold text-[#D97719] border-b-2 border-[#D97719] pb-0.5 hover:text-[#171717] hover:border-[#171717] transition-colors"
                >
                  Enquire now
                </a>
              </div>
            </div>
          </div>

          {/* Right: 3 Standing Books */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 items-end">
            {standingBooks.map((book) => {
              const style = SPINE_STYLES[book.idx % SPINE_STYLES.length];
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => handleSelect(book.idx)}
                  className={`${style.bg} ${style.text} ${style.height} h-64 rounded-t-xl p-3 sm:p-4 flex flex-col justify-between items-center transition-transform duration-300 hover:-translate-y-2 cursor-pointer`}
                >
                  <div className={`w-full border-t-2 border-b ${style.line} h-2`} />

                  <span className="font-extrabold text-xs sm:text-sm tracking-wide whitespace-nowrap [writing-mode:vertical-rl] rotate-180 my-auto">
                    {book.title}
                  </span>

                  <div className="w-full text-center">
                    <div className={`w-full border-t ${style.line} mb-2`} />
                    <span className="text-base sm:text-lg font-extrabold">
                      0{book.idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wooden Bookshelf Base */}
        <div className="h-3.5 w-full bg-[#8C5A32]" />
      </div>
    </section>
  );
}
