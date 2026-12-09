import React from "react";
import { Terminal, Database, Code, Cpu, Camera, CheckCircle2 } from "lucide-react";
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
                "Computer Engineering student actively learning and practising full-stack development."
              </p>

              <p className="mb-4">
                My journey began with a hands-on{" "}
                <span className="text-white font-bold">
                  Diploma in Computer Engineering
                </span>{" "}
                at Meenakshi Krishnan Polytechnic College, where I developed a fascination for how code directly interfaces with databases, machines, and networks.
              </p>

              <p className="mb-4">
                I am currently continuing my academic and engineering growth pursuing a{" "}
                <span className="text-[#F5E900] font-bold">
                  Bachelor of Engineering in Computer Science and Engineering
                </span>{" "}
                at Rajalakshmi Engineering College.
              </p>

              <p className="text-[#B0B0B0]">
                I believe that real engineering competence is forged by building functional web applications, understanding core systems, and learning through hands-on project experience.
              </p>
            </div>

            {/* Core Interest Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">Full-Stack Web</h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    React interfaces connected to Python / Django and PHP backends.
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">Database Systems</h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Relational schema design, SQL queries, and transactional integrity in MySQL.
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">AI & Cloud Focus</h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Evolving knowledge in machine learning, cloud pipelines, and modern APIs.
                  </p>
                </div>
              </div>

              <div className="bg-[#121212] p-5 rounded-2xl border border-[#222222] flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#1d1d1d] text-[#F5E900] shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">Visual Arts & Photography</h3>
                  <p className="text-xs text-[#A0A0A0] leading-normal">
                    Keen eye for framing, contrast, light, and aesthetic balance beyond code.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How I Approach Building Software (5 cols) */}
          <div className="lg:col-span-5 bg-[#141414] p-8 sm:p-9 rounded-[2.5rem] border border-[#252525] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#F5E900] flex items-center justify-center text-[#080808] font-black text-sm">
                  ⚡
                </div>
                <h3 className="text-white font-black text-lg sm:text-xl tracking-tight">
                  HOW I APPROACH BUILDING SOFTWARE
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#A0A0A0] mb-6">
                A structured, practical workflow honed across each prototype and full-stack project:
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
