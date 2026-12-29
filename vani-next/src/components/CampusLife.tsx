'use client';

import React, { useState } from 'react';
import { Monitor, BookOpen, FlaskConical, Trophy } from 'lucide-react';

const ZONES = [
  {
    id: 'computer',
    name: 'Computer Lab',
    icon: Monitor,
    image: '/img/computer-lab.webp',
    description: 'High-speed workstations for coding, digital literacy, and robotics.',
    pos: { x: '22%', y: '28%' },
    transform: 'scale(1.18) translate(8%, 6%)',
  },
  {
    id: 'library',
    name: 'Library',
    icon: BookOpen,
    image: '/img/library.webp',
    description: 'Curated volumes, periodicals, and quiet reading spaces for every grade.',
    pos: { x: '72%', y: '28%' },
    transform: 'scale(1.18) translate(-8%, 6%)',
  },
  {
    id: 'science',
    name: 'Science Lab',
    icon: FlaskConical,
    image: '/img/chemistry-lab.webp',
    description: 'Dedicated Physics, Chemistry, and Biology labs for hands-on inquiry.',
    pos: { x: '26%', y: '72%' },
    transform: 'scale(1.18) translate(8%, -6%)',
  },
  {
    id: 'playground',
    name: 'Playground',
    icon: Trophy,
    image: '/img/sports.webp',
    description: 'Outdoor athletics, cricket nets, karate, silambam, and yoga arena.',
    pos: { x: '72%', y: '72%' },
    transform: 'scale(1.18) translate(-8%, -6%)',
  },
];

export default function CampusLife() {
  const [selected, setSelected] = useState(ZONES[0]);

  return (
    <section id="campus-life" className="relative z-10 py-20 lg:py-28 bg-[#0F4C5C] text-[#FBFCFA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705] mb-2">
            Interactive Campus Map
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Campus Life
          </h2>
          <p className="text-[#FBFCFA]/80 mt-3 text-sm sm:text-base">
            Select a zone on the top-view map to zoom in and explore our facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Top-View Map */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-[#17252A] border border-white/15 aspect-[4/3] overflow-hidden p-6">
              <div
                className="w-full h-full relative rounded-2xl border border-dashed border-[#F2B705]/35 transition-transform duration-500 ease-out"
                style={{ transform: selected.transform }}
              >
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/20">
                    Vani Vidyalaya Campus
                  </span>
                </div>

                {ZONES.map((zone) => {
                  const Icon = zone.icon;
                  const isActive = selected.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelected(zone)}
                      style={{ left: zone.pos.x, top: zone.pos.y }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-[#F2B705] text-[#17252A] scale-110 z-10'
                          : 'bg-[#0F4C5C] text-[#FBFCFA] hover:bg-[#3F7D4E]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{zone.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Zone Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#17252A] mb-5">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-extrabold text-[#F2B705] mb-2">
              {selected.name}
            </h3>
            <p className="text-base text-[#FBFCFA]/85 leading-relaxed">
              {selected.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
