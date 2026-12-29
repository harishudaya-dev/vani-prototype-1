import React, { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { HAPPENINGS } from '../data/schoolData';

export default function Happenings() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(HAPPENINGS.map((h) => h.category))];

  const visibleItems =
    filter === 'All'
      ? HAPPENINGS
      : HAPPENINGS.filter((h) => h.category === filter);

  return (
    <section id="happenings" className="py-16 lg:py-24 bg-[#F5F6F8]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
            News &amp; Events
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            Latest Updates
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Celebrations, competitions, and milestones that bring our vibrant
            school community together.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#171717] text-white shadow-md'
                    : 'bg-white text-[#171717] border border-black/5 hover:border-[#F28C28]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.title}
              className="group bg-white rounded-3xl overflow-hidden border border-black/5 shadow-[0_14px_35px_rgba(0,0,0,0.05)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-[#F28C28] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                    {item.category}
                  </span>
                  <span className="bg-white/95 backdrop-blur-sm text-[#171717] text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Calendar className="w-3 h-3 text-[#F28C28]" />
                    {item.date}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#171717] group-hover:text-[#F28C28] transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#777777] leading-relaxed mb-5">
                    {item.excerpt}
                  </p>
                </div>

                <a
                  href="#admissions"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#171717] group-hover:text-[#F28C28] transition-colors"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
