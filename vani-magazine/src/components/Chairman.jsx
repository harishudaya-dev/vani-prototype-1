import React from 'react';

export default function Chairman() {
  return (
    <section
      id="chairman"
      className="min-h-screen bg-[#FBFCFA] text-[#17252A] px-6 sm:px-12 lg:px-16 py-20 lg:py-28 border-b-2 border-[#0F4C5C] flex items-center"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(15,76,92,0.12) 40px)',
      }}
    >
      <div className="max-w-4xl mx-auto w-full">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B3254A]">
          From the Chairman&apos;s Desk
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold mt-2 mb-8">
          A Letter to Parents &amp; Scholars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <div className="aspect-square overflow-hidden border-2 border-[#17252A]">
              <img
                src="/img/vani vidyalaya school md Dr. G. Ra. Gokul - best cbse school in chennai.webp"
                alt="Dr. G. Ra. Gokul"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-5 text-lg sm:text-xl leading-[40px]">
            <p>
              “Education is not merely the pursuit of academic scores; it is the
              quiet sculpting of character, compassion, and resilience.”
            </p>
            <p className="text-[#17252A]/80">
              Guided by the timeless principles of our founder trustees, we remain
              dedicated to nurturing generations of scholars who balance heritage
              with global readiness.
            </p>
            <div className="pt-4">
              <div className="text-2xl font-extrabold text-[#0F4C5C]">
                Dr. G. Ra. Gokul
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#3F7D4E]">
                Chairman &amp; Managing Director
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
