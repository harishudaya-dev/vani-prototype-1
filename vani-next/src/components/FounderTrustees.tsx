'use client';

import React, { useState } from 'react';

const TRUSTEES = [
  {
    name: 'Late Smt. D. Meenakshi Ammal',
    role: 'Founder Chairperson',
    image: '/img/vani vidyalaya school founder Meenakshi Ammal - best cbse school in chennai.webp',
    note: 'An eternal and inspirational soul whose vision laid the cornerstone of value-based education.',
  },
  {
    name: 'Late Shri. A. N. Radhakrishnan',
    role: 'Founder Chairman',
    image: '/img/vani vidyalaya schoolfounder A.N. Radhakrishnan - best cbse school in chennai.webp',
    note: 'An enlightened forerunner who built institutions anchored in discipline and goodwill.',
  },
  {
    name: 'Mrs. R. Gomathi',
    role: 'Founder Trustee',
    image: '/img/vani vidyalaya school founder Mrs. R.Gomathi - best cbse school in chennai.webp',
    note: 'A dedicated front-runner nurturing student welfare and cultural rootedness.',
  },
];

export default function FounderTrustees() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#B3254A] text-[#FBFCFA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705] mb-2">
            Heritage Wall
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Founder Trustees
          </h2>
          <p className="text-sm sm:text-base text-[#FBFCFA]/80 mt-3">
            Hover or tap each portrait to reveal full colour.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRUSTEES.map((person, idx) => {
            const isColor = activeIdx === idx;
            return (
              <button
                key={person.name}
                type="button"
                onClick={() => setActiveIdx(isColor ? null : idx)}
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-3xl"
              >
                <div className="rounded-3xl overflow-hidden aspect-[4/4] bg-[#17252A] mb-5 border-2 border-[#FBFCFA]/20">
                  <img
                    src={person.image}
                    alt={person.name}
                    className={`w-full h-full object-cover object-top transition-all duration-500 ${
                      isColor
                        ? 'sepia-0 saturate-100 scale-105'
                        : 'sepia-[.85] group-hover:sepia-0 group-hover:scale-105'
                    }`}
                  />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F2B705]">
                  {person.role}
                </span>
                <h3 className="text-xl font-extrabold mt-1 mb-2">{person.name}</h3>
                <p className="text-sm text-[#FBFCFA]/80 leading-relaxed">
                  {person.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
