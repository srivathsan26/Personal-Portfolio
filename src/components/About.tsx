import React from "react";
import { Database, Code, Cpu, Camera } from "lucide-react";
import { PROFILE } from "../data/profile";

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="About Srivathsan V"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
            A LITTLE <span className="text-[#F5E900]">ABOUT ME.</span>
          </h2>
        </div>

        {/* Narrative & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Story (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-[#D0D0D0] text-base sm:text-lg leading-relaxed">
            <div className="bg-[#171717] p-8 sm:p-10 rounded-[2.5rem] border border-[#272727] relative overflow-hidden group hover:border-[#F5E900]/50 transition-colors shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
              {/* Subtle top yellow bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F5E900]/80" />

              <p className="text-white font-black text-xl sm:text-2xl mb-4 leading-snug">
                "Focused on full-stack development and building practical software applications."
              </p>

              <p className="mb-4">{PROFILE.summary}</p>

              <p className="mb-4">
                After completing my{" "}
                <span className="text-white font-bold">
                  Diploma in Computer Engineering
                </span>{" "}
                at Meenakshi Krishnan Polytechnic College (2023–2026) with a{" "}
                <span className="text-[#F5E900] font-bold">
                  9.24/10 CGPA (First Class with Distinction)
                </span>
                , I joined{" "}
                <span className="text-white font-bold">
                  Rajalakshmi Engineering College, Chennai
                </span>{" "}
                via lateral entry to pursue my B.E. in Computer Science and Engineering (2026–2029).
              </p>

              <p className="text-[#B0B0B0]">{PROFILE.goal}</p>
            </div>

            {/* Core Interest Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">
                    Full-Stack Development
                  </h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Integrating React & TypeScript interfaces with Python/Django and Java backends.
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">
                    Database-Driven Systems
                  </h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Relational schema design, SQL queries, and persistence across MySQL and SQLite (JDBC).
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">
                    AI & Cloud Computing
                  </h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Exploring AI-assisted tools, cloud architectures, and scalable software engineering.
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">
                    Photography
                  </h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Sharpening visual framing, contrast, natural lighting, and composition beyond code.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How I Approach Building Software (5 cols) */}
          <div className="lg:col-span-5 bg-[#141414] p-8 sm:p-9 rounded-[2.5rem] border border-[#252525] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#F5E900] flex items-center justify-center text-[#080808] font-black text-sm shrink-0">
                  ⚡
                </div>
                <h3 className="text-white font-black text-lg sm:text-xl tracking-tight">
                  HOW I APPROACH BUILDING SOFTWARE
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#A0A0A0] mb-6">
                A structured, practical workflow honed across independent full-stack applications:
              </p>

              <ol className="space-y-4">
                {PROFILE.approaches.map((item) => (
                  <li
                    key={item.step}
                    className="p-4 rounded-2xl bg-[#1a1a1a] border border-[#2b2b2b] hover:border-[#F5E900]/40 transition-colors flex items-start gap-3.5 group"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#080808] text-[#F5E900] border border-[#F5E900]/40 flex items-center justify-center text-xs font-black shrink-0 mt-0.5 group-hover:bg-[#F5E900] group-hover:text-[#080808] transition-colors">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-white text-sm font-bold mb-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#B0B0B0] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 pt-6 border-t border-[#262626] flex items-center justify-between text-xs text-[#888888]">
              <span>Continuous Improvement</span>
              <span className="text-[#F5E900] font-bold">Practical Engineering</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
