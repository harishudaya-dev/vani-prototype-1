import React from 'react';

const NOTES = [
  {
    text: '[Placeholder Parent Quote 01 — Replace with verified parent testimonial]',
    author: 'Parent (Placeholder)',
    tilt: '-rotate-2',
    bg: 'bg-[#F2B705]/25',
  },
  {
    text: '[Placeholder Student Quote 02 — Replace with verified student testimonial]',
    author: 'Student (Placeholder)',
    tilt: 'rotate-1',
    bg: 'bg-[#FBFCFA]',
  },
  {
    text: '[Placeholder Alumnus Quote 03 — Replace with verified alumnus testimonial]',
    author: 'Alumnus (Placeholder)',
    tilt: '-rotate-1',
    bg: 'bg-[#3F7D4E]/15',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#FBFCFA] text-[#17252A] px-6 sm:px-12 lg:px-16 py-20 lg:py-28 border-b-2 border-[#0F4C5C]"
    >
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B3254A]">
          Noticeboard
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
          Community Notes
        </h2>
      </div>

      {/* Pinned Noticeboard */}
      <div className="bg-[#0F4C5C]/10 border-2 border-[#0F4C5C] p-6 sm:p-10 flex flex-col md:flex-row gap-8 justify-between">
        {NOTES.map((note, idx) => (
          <div
            key={idx}
            className={`${note.bg} ${note.tilt} border-2 border-[#17252A] p-6 flex-1`}
          >
            <div className="w-3 h-3 bg-[#B3254A] mx-auto -mt-8 mb-4 border border-[#17252A]" />
            <p className="text-base font-medium leading-relaxed mb-4">{note.text}</p>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
              {note.author}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
