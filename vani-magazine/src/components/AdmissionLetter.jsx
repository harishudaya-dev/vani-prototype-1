import React, { useState } from 'react';

const GRADES = ['Pre-KG', 'LKG / UKG', 'Grades I–V', 'Grades VI–VIII', 'Grades IX–XII'];

export default function AdmissionLetter() {
  const [form, setForm] = useState({
    parent: '',
    child: '',
    grade: GRADES[0],
    phone: '',
    email: '',
    consent: false,
  });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.parent.trim() || !form.child.trim()) {
      setError('Please fill in both parent and child names.');
      return;
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.consent) {
      setError('Please tick the consent box.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section
      id="admissions"
      className="bg-[#FBFCFA] text-[#17252A] px-6 sm:px-12 lg:px-16 py-20 lg:py-28 border-b-2 border-[#0F4C5C]"
    >
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B3254A]">
          Admissions 2027–28
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2 mb-8">
          Fill-in-the-Blanks Letter
        </h2>

        {sent ? (
          <div className="border-t-2 border-b-2 border-[#3F7D4E] py-8">
            <h3 className="text-2xl font-extrabold text-[#3F7D4E] mb-2">
              Letter Received
            </h3>
            <p className="text-lg">
              Thank you, {form.parent}. We have recorded your admission enquiry for{' '}
              {form.child} ({form.grade}).
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 text-lg sm:text-2xl leading-loose"
          >
            <p>
              Dear Principal, I,{' '}
              <input
                type="text"
                placeholder="Parent Name"
                value={form.parent}
                onChange={(e) => setForm({ ...form, parent: e.target.value })}
                className="border-b-2 border-[#0F4C5C] bg-transparent px-1 font-bold focus:outline-none w-52 sm:w-64"
              />
              , wish to apply for my child{' '}
              <input
                type="text"
                placeholder="Child Name"
                value={form.child}
                onChange={(e) => setForm({ ...form, child: e.target.value })}
                className="border-b-2 border-[#0F4C5C] bg-transparent px-1 font-bold focus:outline-none w-52 sm:w-64"
              />{' '}
              in{' '}
              <select
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="border-b-2 border-[#0F4C5C] bg-transparent px-1 font-bold text-[#0F4C5C] focus:outline-none"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>{' '}
              for 2027–28. Reach me at{' '}
              <input
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="border-b-2 border-[#0F4C5C] bg-transparent px-1 font-bold focus:outline-none w-44 sm:w-52"
              />{' '}
              or{' '}
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border-b-2 border-[#0F4C5C] bg-transparent px-1 font-bold focus:outline-none w-56 sm:w-72"
              />
              .
            </p>

            <label className="flex items-center gap-3 text-sm sm:text-base cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="w-4 h-4 accent-[#0F4C5C]"
              />
              <span>I consent to Vani Vidyalaya contacting me for admissions.</span>
            </label>

            {error && <p className="text-sm font-bold text-[#B3254A]">{error}</p>}

            <button
              type="submit"
              className="bg-[#0F4C5C] hover:bg-[#17252A] text-[#FBFCFA] text-sm font-bold uppercase tracking-wider px-8 py-4 transition-colors"
            >
              Send Admission Letter
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
