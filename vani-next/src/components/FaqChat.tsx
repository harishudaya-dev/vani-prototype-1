'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'Which board is Vani Vidyalaya affiliated with?',
    a: 'We are affiliated to CBSE, New Delhi (Affiliation No. 1930186 | School Code 55133), offering Pre-KG to Grade XII.',
  },
  {
    q: 'When do admissions open for 2027–28?',
    a: 'Admissions for 2027–28 are open now. You can complete the admission letter below to schedule a campus visit.',
  },
  {
    q: 'What streams are available in Senior Secondary?',
    a: 'We offer Science (PCM / PCB) and Commerce streams with Computer Science, lab inquiry, and career guidance.',
  },
];

export default function FaqChat() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#0F4C5C]/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C] mb-2">
            Parent Helpdesk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17252A]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = selectedIdx === idx;
            return (
              <div key={item.q} className="space-y-2">
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`ml-auto block text-left max-w-lg rounded-2xl rounded-br-sm px-5 py-3.5 text-sm sm:text-base font-bold transition-colors ${
                    isOpen
                      ? 'bg-[#0F4C5C] text-[#FBFCFA]'
                      : 'bg-white text-[#17252A] border border-[#0F4C5C]/15 hover:border-[#0F4C5C]/40'
                  }`}
                >
                  {item.q}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="mr-auto max-w-lg rounded-2xl rounded-bl-sm bg-[#3F7D4E] text-[#FBFCFA] px-5 py-4 text-sm sm:text-base leading-relaxed"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
