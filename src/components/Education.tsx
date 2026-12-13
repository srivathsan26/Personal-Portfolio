import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { EDUCATION_LIST } from "../data/education";

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Education and Academic Journey"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
            <span>FOUNDATIONS & ACADEMICS</span>
          </div>
          <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
            MY LEARNING <span className="text-[#F5E900]">JOURNEY.</span>
          </h2>
        </div>

        {/* Timeline Sequence */}
        <div className="relative border-l-2 border-[#242424] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {EDUCATION_LIST.map((edu, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#121212] border-2 border-[#F5E900] group-hover:scale-125 transition-transform flex items-center justify-center shadow-[0_0_12px_rgba(245,233,0,0.4)]"
              >
                <div className="w-2 h-2 rounded-full bg-[#F5E900]" />
              </div>

              {/* Card Container */}
              <div className="bg-[#171717] rounded-[2.2rem] p-6 sm:p-8 border-2 border-[#262626] group-hover:border-[#F5E900]/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,233,0,0.15)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-black text-[#F5E900] bg-[#222222] px-3.5 py-1 rounded-full uppercase tracking-wider w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </span>

                  {edu.statusLabel ? (
                    <span className="text-xs font-bold text-[#080808] bg-[#F5E900] px-3 py-1 rounded-full">
                      {edu.statusLabel}
                    </span>
                  ) : (
                    !edu.isConfirmedDates && (
                      <span className="text-[11px] text-[#888888] italic">
                        Foundational Schooling
                      </span>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#F5E900] transition-colors">
                    {edu.institution}
                  </h3>
                  {edu.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#9E9E9E]">
                      <MapPin className="w-3.5 h-3.5 text-[#F5E900]" />
                      {edu.location}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#F5E900] font-bold mb-3">
                  {edu.degree}
                </p>

                <p className="text-xs sm:text-sm text-[#A8A8A8] leading-relaxed max-w-3xl">
                  {edu.notes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
