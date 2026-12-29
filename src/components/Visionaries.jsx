import React from 'react';
import { VISIONARIES } from '../data/schoolData';

export default function Visionaries() {
  const founders = VISIONARIES.slice(0, 3);

  return (
    <section id="visionaries" className="py-16 lg:py-24 bg-[#F5F6F8]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-3">
            Leadership &amp; Legacy
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] leading-tight">
            Meet The Visionaries Behind Our Success
          </h2>
          <p className="text-[#777777] mt-4 text-base sm:text-lg">
            Guided by illustrious founders who shaped Vani Vidyalaya into a beacon
            of academic excellence.
          </p>
        </div>

        {/* 3-Column Arch-Framed Founder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {founders.map((person, idx) => (
            <article
              key={person.name}
              className="group relative bg-white rounded-3xl p-6 sm:p-7 border border-black/5 shadow-[0_18px_45px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Top Accent Bar */}
              <div className="w-14 h-1 rounded-full bg-[#F28C28] mb-6" />

              {/* Circular Portrait */}
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-[#FFF3E6] border-4 border-[#FFF3E6] shadow-md mb-6">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#D97719] bg-[#FFF3E6] px-3.5 py-1 rounded-full mb-3">
                0{idx + 1} • {person.role}
              </span>

              <h3 className="text-xl font-extrabold text-[#171717] mb-2.5">
                {person.name}
              </h3>

              <p className="text-sm text-[#777777] leading-relaxed">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
