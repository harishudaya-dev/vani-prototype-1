import React, { useState } from 'react';

const PLACES = [
  {
    id: 'labs',
    name: 'Science & Computer Labs',
    image: '/img/computer-lab.webp',
    detail: 'High-speed computer workstations alongside Physics, Chemistry, and Biology laboratories.',
    x: '22%',
    y: '30%',
  },
  {
    id: 'library',
    name: 'School Library',
    image: '/img/library.webp',
    detail: 'Curated volumes, periodicals, and quiet reading spaces for every grade.',
    x: '74%',
    y: '32%',
  },
  {
    id: 'sports',
    name: 'Sports & Athletics',
    image: '/img/sports.webp',
    detail: 'Cricket, karate, silambam, yoga, and track & field training grounds.',
    x: '50%',
    y: '74%',
  },
];

export default function CampusMap() {
  const [active, setActive] = useState(PLACES[0]);

  return (
    <section
      id="campus"
      className="bg-[#0F4C5C] text-[#FBFCFA] px-6 sm:px-12 lg:px-16 py-20 lg:py-28"
    >
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
          Interactive Campus Map
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">Campus Life</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Clickable Illustrated Map */}
        <div className="lg:col-span-6 relative aspect-[4/3] bg-[#17252A] border-2 border-[#F2B705] p-6">
          <div className="w-full h-full border border-dashed border-[#FBFCFA]/30 relative">
            {PLACES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(p)}
                style={{ left: p.x, top: p.y }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active.id === p.id
                    ? 'bg-[#F2B705] text-[#17252A]'
                    : 'bg-[#0F4C5C] text-[#FBFCFA] hover:bg-[#3F7D4E]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Place Photo */}
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden border-2 border-[#FBFCFA] mb-5">
            <img
              src={active.image}
              alt={active.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-2xl font-extrabold text-[#F2B705] mb-2">
            {active.name}
          </h3>
          <p className="text-base text-[#FBFCFA]/85">{active.detail}</p>
        </div>
      </div>
    </section>
  );
}
