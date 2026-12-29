import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function BottomAdmissionsBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#171717]/95 backdrop-blur-md border-t-2 border-[#F28C28]/60 shadow-[0_-12px_35px_rgba(0,0,0,0.25)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm sm:text-lg font-extrabold text-[#F28C28] tracking-wide truncate">
            Admissions Open 2027–28 • Limited Seats
          </div>
          <div className="text-xs sm:text-sm text-white/80 truncate mt-0.5">
            Pre-KG to Grade XII • K.K. Nagar, Chennai
          </div>
        </div>

        <a
          href="#admissions"
          className="inline-flex items-center gap-2.5 bg-[#F28C28] hover:bg-[#D97719] text-white text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-colors shrink-0 shadow-[0_8px_22px_rgba(242,140,40,0.38)]"
        >
          <span>Apply for Admission</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      </div>
    </div>
  );
}
