import React from "react";
import { Calendar, MapPin, Building, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_LIST } from "../data/experience";

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Experience and Collegiate Involvement"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
            <span>ROLES & INTERNSHIPS</span>
          </div>
          <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
            EXPERIENCE & <span className="text-[#F5E900]">INVOLVEMENT.</span>
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EXPERIENCE_LIST.map((exp) => (
            <div
              key={exp.id}
              className="bg-[#171717] rounded-[2.5rem] p-7 sm:p-10 border-2 border-[#262626] hover:border-[#F5E900]/70 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_35px_rgba(245,233,0,0.18)]"
            >
              <div>
                {/* Period badge and status */}
                <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#F5E900] bg-[#222222] px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </span>

                  <span className="text-xs font-bold text-[#A0A0A0] flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        exp.status === "active"
                          ? "bg-emerald-400"
                          : "bg-[#777777]"
                      }`}
                    />
                    {exp.status === "active" ? "Current Involvement" : "Completed"}
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-2xl font-black text-white mb-1 tracking-tight">
                  {exp.role}
                </h3>

                {/* Organization & Context */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#F5E900] font-bold mb-4">
                  <span className="flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    {exp.organization}
                  </span>
                  <span className="text-[#777777]">·</span>
                  <span className="text-[#CCCCCC]">{exp.context}</span>
                  {exp.location && (
                    <>
                      <span className="text-[#777777]">·</span>
                      <span className="flex items-center gap-1 text-[#8E8E8E] text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-[#C8C8C8] leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Responsibilities or Exposure */}
                <div className="space-y-2.5 bg-[#121212] p-5 rounded-2xl border border-[#222222]">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#888888] mb-2">
                    {exp.sectionHeading}:
                  </p>
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div
                      key={rIdx}
                      className="flex items-start gap-2.5 text-xs text-[#B0B0B0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F5E900] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#252525] flex items-center justify-between text-xs text-[#777777]">
                <span>Verified profile experience</span>
                <span className="text-[#F5E900] font-bold">
                  {exp.status === "active" ? "Active Role" : "Practical Exposure"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
