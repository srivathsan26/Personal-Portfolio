import React, { useState } from "react";
import { ArrowDown, Sparkles, FolderGit2, Mail } from "lucide-react";
import { PROFILE } from "../data/profile";
import { YellowBlob, FloatingOrganicOrb } from "./MotionShapes";

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleScrollTo = (targetId: string) => {
    const elem = document.getElementById(targetId);
    if (elem) {
      const topOffset = 85;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-label="Introduction and Hero"
    >
      {/* Ambient background yellow glow orbs */}
      <YellowBlob size="xl" className="absolute -top-20 -left-20" />
      <YellowBlob size="lg" className="absolute top-1/2 -right-24" />
      <YellowBlob size="md" className="absolute bottom-10 left-1/3 opacity-15" />

      {/* Floating decorative vector orbs */}
      <FloatingOrganicOrb className="absolute top-24 right-12 w-16 h-16 sm:w-24 sm:h-24 opacity-60 hidden md:block" />
      <FloatingOrganicOrb
        reverse
        className="absolute bottom-28 left-8 w-14 h-14 sm:w-20 sm:h-20 opacity-50 hidden sm:block"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Column: Typography & CTAs (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-4 text-[#F5E900] tracking-wider text-xs sm:text-sm uppercase font-black">
            <Sparkles className="w-4 h-4 text-[#F5E900] animate-pulse" />
            <span>COMPUTER SCIENCE STUDENT · ASPIRING FULL-STACK DEVELOPER</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-white tracking-tight leading-[0.95] mb-3 text-[clamp(2.8rem,7.5vw,6.5rem)] font-black">
            HI, I'M <span className="text-[#F5E900] text-glow-yellow">SRIVATHSAN.</span>
          </h1>

          {/* Supporting Headline */}
          <h2 className="text-[#E0E0E0] tracking-tight leading-tight mb-6 text-[clamp(1.5rem,3.8vw,3.2rem)] font-black">
            I BUILD THINGS FOR THE WEB.
          </h2>

          {/* Supporting Description */}
          <p className="text-[#B0B0B0] text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed mb-8">
            Exploring full-stack development through practical projects, databases and interactive web experiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => handleScrollTo("projects")}
              className="inline-flex items-center justify-center gap-3 bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] px-7 py-4 rounded-full text-base sm:text-lg font-black tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(245,233,0,0.4)] hover:shadow-[0_0_35px_rgba(245,233,0,0.7)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <FolderGit2 className="w-5 h-5 text-[#080808]" />
              <span>EXPLORE MY WORK</span>
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo("contact")}
              className="inline-flex items-center justify-center gap-3 bg-[#171717] text-white hover:text-[#080808] hover:bg-[#F5E900] border-2 border-[#2c2c2c] hover:border-[#F5E900] px-7 py-4 rounded-full text-base sm:text-lg font-black tracking-wide transition-all duration-300 shadow-sm hover:shadow-[0_0_25px_rgba(245,233,0,0.4)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <Mail className="w-5 h-5 text-[#F5E900] group-hover:text-[#080808]" />
              <span>LET'S CONNECT</span>
            </button>
          </div>

          {/* Fast Credibility Badges (Truthful & Simple) */}
          <div className="mt-10 pt-6 border-t border-[#222222] flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#D0D0D0]">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900] shadow-[0_0_8px_#F5E900]" />
              <strong className="text-white">Rajalakshmi Engineering College</strong> (B.E. CSE)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900] shadow-[0_0_8px_#F5E900]" />
              <strong className="text-white">Diploma</strong> in Computer Engineering
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900] shadow-[0_0_8px_#F5E900]" />
              Greater Chennai Area
            </span>
          </div>
        </div>

        {/* Right Column: Stylized Portrait with Electric Yellow Halo (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div
            className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-[2.5rem] p-2 transition-transform duration-500 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${mousePos.x * 6}deg) rotateX(${
                -mousePos.y * 6
              }deg)`,
            }}
          >
            {/* Glowing Backdrop Border */}
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-[#F5E900]/40 via-[#171717] to-[#F5E900]/20 blur-md -z-10" />

            {/* Container */}
            <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-[#121212] border-2 border-[#F5E900]/40 shadow-[0_0_40px_rgba(245,233,0,0.25)] flex items-center justify-center group">
              <img
                src={PROFILE.portraitPath}
                alt="Portrait of Srivathsan V styled with electric yellow glow and organic curves"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />

              {/* Subtle glass footer info tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#080808]/85 backdrop-blur-md border border-[#333333] rounded-2xl p-3 text-center">
                <p className="text-white text-xs sm:text-sm font-black tracking-wide">
                  SRIVATHSAN V
                </p>
                <p className="text-[#F5E900] text-[11px] font-bold">
                  B.E. CSE · FULL-STACK DEVELOPER
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#808080] hover:text-[#F5E900] transition-colors cursor-pointer">
        <button
          type="button"
          onClick={() => handleScrollTo("about")}
          className="flex flex-col items-center gap-1 group focus:outline-none"
          aria-label="Scroll to About Me section"
        >
          <span className="text-[11px] tracking-widest uppercase font-black group-hover:text-[#F5E900] transition-colors">
            SCROLL DOWN
          </span>
          <ArrowDown className="w-4 h-4 text-[#F5E900] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
