'use client';

import React from 'react';
import { motion } from 'framer-motion';

const SCHOOLS = [
  { name: 'Arulmigu Meenakshi Amman Hr. Sec. School', since: '1995', logo: '/img/amahss.png' },
  { name: 'Meenakshi Ammal Matric Hr. Sec. School', since: '1998', logo: '/img/mamhss.png' },
  { name: 'Vani Vidyalaya Sr. Sec. & Junior College', since: '2002', logo: '/img/newlogo.webp' },
  { name: 'Arulmigu Meenakshi Amman Public School', since: '2010', logo: '/img/amaps.png' },
  { name: 'Meenakshi Ammal Global School', since: '2010', logo: '/img/mags.png' },
];

export default function GroupTree() {
  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#3F7D4E]/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3F7D4E] mb-2">
            Meenakshi Group of Schools
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
            Rooted Since 1983
          </h2>
        </div>

        {/* Trunk */}
        <div className="flex flex-col items-center">
          <div className="bg-[#3F7D4E] text-[#FBFCFA] px-8 py-4 rounded-full font-extrabold text-sm tracking-wider uppercase">
            Meenakshi Group • Since 1983
          </div>
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-0.5 h-10 bg-[#3F7D4E] origin-top"
          />
          <div className="hidden lg:block w-4/5 h-0.5 bg-[#3F7D4E]/40 mb-8" />
        </div>

        {/* 5 Branches */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {SCHOOLS.map((school, idx) => (
            <motion.div
              key={school.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-[#FBFCFA] rounded-2xl p-5 border border-[#3F7D4E]/20 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-[#3F7D4E]/15 flex items-center justify-center p-2 mb-4">
                <img
                  src={school.logo}
                  alt={school.name}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
              <h3 className="text-sm font-extrabold text-[#17252A] leading-snug mb-2">
                {school.name}
              </h3>
              <span className="mt-auto text-[11px] font-bold uppercase tracking-wider text-[#3F7D4E]">
                Since {school.since}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
