import React, { useState } from 'react';

const FAQS = [
  {
    q: 'Which board is Vani Vidyalaya affiliated with?',
    a: 'CBSE, New Delhi (Affiliation No. 1930186), offering Pre-KG to Grade XII.',
  },
  {
    q: 'When do admissions open for 2027–28?',
    a: 'Admissions for 2027–28 are open now. Complete the admission letter below to apply.',
  },
  {
    q: 'What streams are offered in Senior Secondary?',
    a: 'Science (PCM / PCB) and Commerce streams with Computer Science and lab inquiry.',
  },
];

export default function FaqChat() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="bg-[#FBFCFA] text-[#17252A] px-6 sm:px-12 lg:px-16 py-20 lg:py-28 border-b-2 border-[#0F4C5C]"
    >
      <div className="max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3F7D4E]">
          Chat Conversation
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2 mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {FAQS.map((item, idx) => (
            <div key={item.q} className="space-y-2">
              <button
                type="button"
                onClick={() => setOpen(idx)}
                className={`ml-auto block text-left max-w-lg px-5 py-3.5 border-2 border-[#17252A] font-bold text-sm sm:text-base ${
                  open === idx
                    ? 'bg-[#0F4C5C] text-[#FBFCFA]'
                    : 'bg-white text-[#17252A]'
                }`}
              >
                {item.q}
              </button>
              {open === idx && (
                <div className="mr-auto max-w-lg bg-[#3F7D4E] text-[#FBFCFA] border-2 border-[#17252A] px-5 py-4 text-sm sm:text-base">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
