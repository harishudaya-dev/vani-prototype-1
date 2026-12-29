import React, { useState } from 'react';

const EVENTS = [
  {
    date: '05',
    month: 'SEP',
    title: "Teachers' Day",
    image: '/img/news/vani vidyalaya school founderas day meeting - best cbse school in chennai.webp',
    detail: 'Students honour faculty with cultural tributes and gratitude assemblies.',
  },
  {
    date: '11',
    month: 'OCT',
    title: 'Saraswathi Pooja',
    image: '/img/festivals.webp',
    detail: 'Traditional Ayudha & Saraswathi Pooja celebrations invoking wisdom and learning.',
  },
  {
    date: '20',
    month: 'OCT',
    title: 'Diwali Celebrations',
    image: '/img/recent_news/grand-parents-day/img-01.webp',
    detail: 'Eco-friendly rangoli, lamps, and festive assemblies across campus.',
  },
];

export default function NewsCalendar() {
  const [selected, setSelected] = useState(EVENTS[0]);

  return (
    <section
      id="news"
      className="bg-[#F2B705] text-[#17252A] px-6 sm:px-12 lg:px-16 py-20 lg:py-28"
    >
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17252A]/75">
          School Calendar
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
          News &amp; Events
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          {EVENTS.map((ev) => {
            const isActive = selected.date === ev.date;
            return (
              <button
                key={ev.date}
                type="button"
                onClick={() => setSelected(ev)}
                className={`w-full text-left p-5 border-2 border-[#17252A] flex items-center gap-5 transition-colors ${
                  isActive
                    ? 'bg-[#17252A] text-[#FBFCFA]'
                    : 'bg-[#FBFCFA] text-[#17252A] hover:bg-[#0F4C5C] hover:text-[#FBFCFA]'
                }`}
              >
                <div className="text-center shrink-0 pr-4 border-r border-current/25">
                  <div className="text-2xl font-extrabold leading-none">{ev.date}</div>
                  <div className="text-xs font-bold uppercase">{ev.month}</div>
                </div>
                <h3 className="text-xl font-extrabold">{ev.title}</h3>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#FBFCFA] border-2 border-[#17252A] p-6 sm:p-8">
          <div className="aspect-[16/9] overflow-hidden border border-[#17252A] mb-5">
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#B3254A]">
            {selected.date} {selected.month}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-2">
            {selected.title}
          </h3>
          <p className="text-base text-[#17252A]/80">{selected.detail}</p>
        </div>
      </div>
    </section>
  );
}
