import React from 'react';
import { VISIONARIES } from '../data/schoolData';

export default function Visionaries() {
  const founders = VISIONARIES.slice(0, 3);

  return (
    <section
      id="visionaries"
      className="relative py-16 lg:py-24 bg-white text-[#171717] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] leading-tight">
            Meet The Visionaries Behind Our Success
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Guided by illustrious founders who shaped Vani Vidyalaya into a beacon
            of academic excellence.
          </p>
        </div>

        {/* Connected Staggered Circular Portraits (No Cards) */}
        <div className="relative">
          {/* Connecting Zig-Zag Line on Desktop */}
          <svg
            viewBox="0 0 1200 220"
            fill="none"
            className="hidden md:block absolute top-14 left-0 w-full h-44 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points="0,120 200,55 600,155 1000,55 1200,120"
              stroke="#F28C28"
              strokeOpacity="0.6"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            {founders.map((person, idx) => (
              <div
                key={person.name}
                className={`flex flex-col items-center text-center ${
                  idx === 1 ? 'md:mt-16' : ''
                }`}
              >
                <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden border-[3px] border-[#F28C28] bg-[#F5F6F8] shadow-[0_18px_40px_rgba(0,0,0,0.08)] mb-5">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F28C28] mb-1">
                  {person.role}
                </span>
                <h3 className="text-xl font-extrabold text-[#171717] mb-2">
                  {person.name}
                </h3>
                <p className="text-sm text-[#777777] leading-relaxed max-w-xs">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
