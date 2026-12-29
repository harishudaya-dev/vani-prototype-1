import React from 'react';

const TRUSTEES = [
  {
    name: 'Late Smt. D. Meenakshi Ammal',
    role: 'Founder Chairperson',
    image: '/img/vani vidyalaya school founder Meenakshi Ammal - best cbse school in chennai.webp',
    size: 'lg:col-span-5',
  },
  {
    name: 'Late Shri. A. N. Radhakrishnan',
    role: 'Founder Chairman',
    image: '/img/vani vidyalaya schoolfounder A.N. Radhakrishnan - best cbse school in chennai.webp',
    size: 'lg:col-span-4 lg:mt-16',
  },
  {
    name: 'Mrs. R. Gomathi',
    role: 'Founder Trustee',
    image: '/img/vani vidyalaya school founder Mrs. R.Gomathi - best cbse school in chennai.webp',
    size: 'lg:col-span-3 lg:mt-8',
  },
];

export default function Trustees() {
  return (
    <section
      id="trustees"
      className="bg-[#B3254A] text-[#FBFCFA] px-6 sm:px-12 lg:px-16 py-20 lg:py-28"
    >
      <div className="mb-14">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
          Museum Wall
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
          Founder Trustees
        </h2>
      </div>

      {/* Different-Sized Square Frames */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {TRUSTEES.map((person) => (
          <div key={person.name} className={person.size}>
            <div className="aspect-square overflow-hidden border-4 border-[#FBFCFA] bg-[#17252A] mb-4">
              <img
                src={person.image}
                alt={person.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F2B705]">
              {person.role}
            </span>
            <h3 className="text-xl font-extrabold mt-1">{person.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
