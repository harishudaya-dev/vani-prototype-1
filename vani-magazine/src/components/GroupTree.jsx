import React from 'react';
import { motion } from 'framer-motion';

const BRANCHES = [
  { name: 'Arulmigu Meenakshi Amman Hr. Sec. School', year: '1995', logo: '/img/amahss.png' },
  { name: 'Meenakshi Ammal Matric Hr. Sec. School', year: '1998', logo: '/img/mamhss.png' },
  { name: 'Vani Vidyalaya Sr. Sec. & Junior College', year: '2002', logo: '/img/newlogo.webp' },
  { name: 'Arulmigu Meenakshi Amman Public School', year: '2010', logo: '/img/amaps.png' },
  { name: 'Meenakshi Ammal Global School', year: '2010', logo: '/img/mags.png' },
];

export default function GroupTree() {
  return (
    <section
      id="group"
      className="bg-[#3F7D4E] text-[#FBFCFA] px-6 sm:px-12 lg:px-16 py-20 lg:py-28"
    >
      <div className="mb-12 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
          Meenakshi Group of Schools
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
          Growing Since 1983
        </h2>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-[#FBFCFA] text-[#17252A] px-8 py-3 font-extrabold text-sm uppercase tracking-wider border-2 border-[#17252A]">
          Since 1983
        </div>
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-0.5 h-10 bg-[#FBFCFA] origin-top"
        />
        <div className="hidden lg:block w-4/5 h-0.5 bg-[#FBFCFA]/60 mb-8" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {BRANCHES.map((b, idx) => (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="bg-[#FBFCFA] text-[#17252A] p-5 border-2 border-[#17252A] flex flex-col items-center text-center"
          >
            <img
              src={b.logo}
              alt={b.name}
              className="h-16 w-auto object-contain mb-4"
            />
            <h3 className="text-sm font-extrabold leading-snug mb-2">{b.name}</h3>
            <span className="mt-auto text-xs font-bold text-[#3F7D4E]">
              Since {b.year}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
