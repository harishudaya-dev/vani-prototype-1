'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Pre-KG – Grade V',
    subtitle: 'Foundational & Primary Wing',
    details:
      'Play-way, phonics, storytelling, early numeracy, and sensory discovery aligned with NEP 2020.',
  },
  {
    step: '02',
    title: 'Grades VI – VIII',
    subtitle: 'Middle School Programme',
    details:
      'Interdisciplinary projects, laboratory inquiry, Olympiads, debates, and structured life-skills.',
  },
  {
    step: '03',
    title: 'Grades IX – XII',
    subtitle: 'Senior Secondary & Junior College',
    details:
      'Focused CBSE Board preparation across Science (PCM/PCB), Commerce & Computer Science streams.',
  },
  {
    step: '04',
    title: 'Digital Labs, NCC & Athletics',
    subtitle: 'Co-Curricular Excellence',
    details:
      'Coding, robotics, NCC leadership, Bharatanatyam, yoga, cricket, karate, and silambam.',
  },
];

export default function Programs() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="programs" className="relative z-10 py-20 lg:py-28 bg-[#0F4C5C]/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C] mb-2">
            Academic Staircase
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
            Programs Offered
          </h2>
        </div>

        {/* Rising Staircase Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
          {STEPS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const offsetClasses = [
              'lg:mb-0',
              'lg:mb-8',
              'lg:mb-16',
              'lg:mb-24',
            ][idx];

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`${offsetClasses}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className={`w-full text-left rounded-2xl p-6 transition-colors border ${
                    isOpen
                      ? 'bg-[#0F4C5C] text-[#FBFCFA] border-[#0F4C5C]'
                      : 'bg-[#FBFCFA] text-[#17252A] border-[#0F4C5C]/15 hover:border-[#0F4C5C]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-bold tracking-widest ${
                        isOpen ? 'text-[#F2B705]' : 'text-[#0F4C5C]'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? 'rotate-180 text-[#F2B705]' : ''
                      }`}
                    />
                  </div>
                  <h3 className="text-xl font-extrabold mb-1">{item.title}</h3>
                  <p
                    className={`text-xs font-semibold ${
                      isOpen ? 'text-[#FBFCFA]/80' : 'text-[#3F7D4E]'
                    }`}
                  >
                    {item.subtitle}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-[#FBFCFA]/85 leading-relaxed mt-4 pt-4 border-t border-white/15">
                          {item.details}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
