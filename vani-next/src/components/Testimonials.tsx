'use client';

import React from 'react';
import { motion } from 'framer-motion';

const NOTES = [
  {
    quote:
      'Vani Vidyalaya has given my daughter not just strong academic foundations, but remarkable confidence on stage and in sports.',
    author: 'Parent of Grade VIII Student (Placeholder)',
    tilt: '-rotate-2',
    bg: 'bg-[#FFF9E6]',
  },
  {
    quote:
      'The Science laboratories and dedicated faculty helped me achieve 491/500 in the CBSE Board exams.',
    author: 'CBSE Topper Alumnus (Placeholder)',
    tilt: 'rotate-1',
    bg: 'bg-white',
  },
  {
    quote:
      'What sets Vani Vidyalaya apart is the balance between discipline, cultural values, and modern teaching methods.',
    author: 'Parent of Grade V Student (Placeholder)',
    tilt: '-rotate-1',
    bg: 'bg-[#F0F7F4]',
  },
  {
    quote:
      'From Bharatanatyam to Olympiad coaching, the school encourages every talent with genuine care.',
    author: 'Senior Secondary Student (Placeholder)',
    tilt: 'rotate-2',
    bg: 'bg-[#FFF5F7]',
  },
];

export default function Testimonials() {
  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#B3254A] mb-2">
            Community Noticeboard
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
            Parent &amp; Student Notes
          </h2>
        </div>

        {/* Noticeboard */}
        <div className="rounded-3xl bg-[#0F4C5C]/5 border border-[#0F4C5C]/15 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {NOTES.map((note, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`${note.bg} ${note.tilt} hover:rotate-0 transition-transform duration-300 rounded-2xl p-6 border border-[#17252A]/10 relative`}
              >
                {/* Pin */}
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full bg-[#B3254A] block mx-auto -mt-8 mb-4 ring-4 ring-[#FBFCFA]"
                />
                <p className="text-sm sm:text-base text-[#17252A]/85 leading-relaxed mb-5">
                  “{note.quote}”
                </p>
                <div className="text-xs font-bold text-[#0F4C5C] border-t border-black/10 pt-3">
                  {note.author}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
