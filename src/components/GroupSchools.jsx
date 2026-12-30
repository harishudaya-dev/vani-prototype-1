import React from 'react';
import mgiMainLogo from '../assets/mgi-main-logo.webp';
import logoAmahss from '../../img/amahss.png';
import logoMamhss from '../../img/mamhss.png';
import logoAmaps from '../../img/amaps.png';
import logoMags from '../../img/mags.png';
import logoKvvs from '../assets/kvvs-logo.png';

const SISTER_SCHOOLS = [
  {
    name: 'Arulmigu Meenakshi Amman Higher Secondary School',
    since: 'Since 1995',
    logo: logoAmahss,
  },
  {
    name: 'Meenakshi Ammal Matric Hr. Secondary School',
    since: 'Since 1998',
    logo: logoMamhss,
  },
  {
    name: 'Arulmigu Meenakshi Amman Public School',
    since: 'Since 2010',
    logo: logoAmaps,
  },
  {
    name: 'Meenakshi Ammal Global School',
    since: 'Since 2010',
    logo: logoMags,
  },
  {
    name: 'Kanchi Vani Vidyalaya',
    since: 'Since 2014',
    logo: logoKvvs,
  },
];

export default function GroupSchools() {
  return (
    <section id="group-schools" className="py-16 lg:py-24 bg-white border-y border-black/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
            Institutional Heritage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717]">
            Meenakshi Group of Schools
          </h2>
        </div>

        {/* Main Parent / Founder Institution Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="bg-gradient-to-br from-[#FFF3E6] to-[#FFE5C8] rounded-3xl px-8 py-6 sm:px-12 sm:py-8 shadow-[0_16px_40px_rgba(242,140,40,0.12)] border border-[#F28C28]/25 flex flex-col items-center text-center max-w-md w-full">
            <img
              src={mgiMainLogo}
              alt="Meenakshi Group of Institutions"
              className="h-20 sm:h-24 w-auto object-contain mb-3"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D97719]">
              Parent &amp; Founding Trust
            </span>
          </div>
          {/* Subtle Architectural Connector */}
          <div className="w-px h-8 bg-gradient-to-b from-[#F28C28] to-black/10" />
        </div>

        {/* 5 Sister Schools */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SISTER_SCHOOLS.map((school) => (
            <div
              key={school.name}
              className="group bg-[#F5F6F8] hover:bg-white rounded-2xl p-6 border border-black/5 hover:border-[#F28C28]/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white p-3 shadow-sm border border-black/5 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={school.logo}
                  alt={school.name}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
              <h3 className="text-sm font-extrabold text-[#171717] leading-snug mb-3">
                {school.name}
              </h3>
              <span className="mt-auto inline-block text-[11px] font-bold uppercase tracking-wider text-[#D97719] bg-[#FFF3E6] px-3 py-1 rounded-full">
                {school.since}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
