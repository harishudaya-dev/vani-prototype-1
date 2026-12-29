'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';

const EVENTS = [
  {
    id: 'teachers',
    date: 'SEP 05',
    title: "Teachers' Day",
    image: '/img/news/vani vidyalaya school founderas day meeting - best cbse school in chennai.webp',
    detail:
      'Students honour faculty with cultural tributes, gratitude assemblies, and student-led classroom sessions.',
  },
  {
    id: 'saraswathi',
    date: 'OCT 11',
    title: 'Saraswathi Pooja',
    image: '/img/festivals.webp',
    detail:
      'Traditional Ayudha & Saraswathi Pooja celebrations invoking wisdom, music, and reverence for learning.',
  },
  {
    id: 'diwali',
    date: 'OCT 20',
    title: 'Diwali Celebrations',
    image: '/img/recent_news/grand-parents-day/img-01.webp',
    detail:
      'Eco-friendly rangoli competitions, lamps, and festive assemblies celebrating light over darkness.',
  },
];

export default function EventsCalendar() {
  const [selectedId, setSelectedId] = useState(EVENTS[0].id);
  const active = EVENTS.find((e) => e.id === selectedId) || EVENTS[0];

  return (
    <section id="events" className="relative z-10 py-20 lg:py-28 bg-[#0F4C5C]/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3F7D4E] mb-2">
            School Calendar
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
            News &amp; Events
          </h2>
          <p className="text-[#17252A]/75 mt-3 text-sm sm:text-base">
            Select a date on the school calendar to flip open the celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Date Selector */}
          <div className="lg:col-span-5 space-y-3">
            {EVENTS.map((ev) => {
              const isSelected = ev.id === selectedId;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSelectedId(ev.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center gap-5 ${
                    isSelected
                      ? 'bg-[#0F4C5C] text-[#FBFCFA] border-[#0F4C5C]'
                      : 'bg-[#FBFCFA] text-[#17252A] border-[#0F4C5C]/15 hover:border-[#0F4C5C]/40'
                  }`}
                >
                  <div
                    className={`px-3.5 py-2 rounded-xl text-center shrink-0 font-extrabold text-xs ${
                      isSelected
                        ? 'bg-[#F2B705] text-[#17252A]'
                        : 'bg-[#0F4C5C]/10 text-[#0F4C5C]'
                    }`}
                  >
                    {ev.date}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-extrabold">{ev.title}</h3>
                  </div>
                  <Calendar className="w-4 h-4 opacity-70 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Flip-Open Calendar Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ rotateX: -12, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 12, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-[#FBFCFA] rounded-3xl overflow-hidden border border-[#0F4C5C]/15"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#B3254A] mb-2">
                    {active.date}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#17252A] mb-2">
                    {active.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#17252A]/80 leading-relaxed">
                    {active.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
