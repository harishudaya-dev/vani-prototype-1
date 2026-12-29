import React from 'react';
import { motion } from 'framer-motion';

const STAIRS = [
  {
    level: '01',
    title: 'Pre-KG – V',
    desc: 'Foundational & Primary Wing — phonics, storytelling, sensory play, and early numeracy.',
    width: 'lg:w-[55%]',
    bg: 'bg-[#FBFCFA] text-[#17252A]',
  },
  {
    level: '02',
    title: 'VI – VIII',
    desc: 'Middle School — interdisciplinary projects, science inquiry, Olympiads, and debates.',
    width: 'lg:w-[70%]',
    bg: 'bg-[#F2B705] text-[#17252A]',
  },
  {
    level: '03',
    title: 'IX – XII',
    desc: 'Senior Secondary — CBSE Board rigour across Science, Commerce, and Computer Science.',
    width: 'lg:w-[85%]',
    bg: 'bg-[#3F7D4E] text-[#FBFCFA]',
  },
  {
    level: '04',
    title: 'Digital Labs / NCC / Athletics',
    desc: 'Coding, robotics, NCC leadership, Bharatanatyam, yoga, cricket, karate, and silambam.',
    width: 'lg:w-full',
    bg: 'bg-[#0F4C5C] text-[#FBFCFA]',
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="bg-[#FBFCFA] px-6 sm:px-12 lg:px-16 py-20 lg:py-28 border-b-2 border-[#0F4C5C]"
    >
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C]">
          Academic Staircase
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#17252A] mt-2">
          Programs Offered
        </h2>
      </div>

      {/* Full-Width Rising Staircase (No Tabs) */}
      <div className="flex flex-col items-end space-y-4">
        {STAIRS.map((s, idx) => (
          <motion.div
            key={s.level}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className={`w-full ${s.width} ${s.bg} p-6 sm:p-8 border-2 border-[#17252A]`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest opacity-70">
                  STEP {s.level}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">{s.title}</h3>
              </div>
              <p className="text-sm sm:text-base max-w-md opacity-90">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
