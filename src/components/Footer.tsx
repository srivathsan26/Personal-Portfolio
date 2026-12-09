import React from "react";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";
import { PROFILE } from "../data/profile";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1f1f1f] py-14 px-4 sm:px-6 lg:px-8 text-[#888888]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Positioning */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="text-2xl font-black text-white tracking-tight">
              SRIVATHSAN V
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900] shadow-[0_0_8px_#F5E900]" />
          </div>
          <p className="text-xs text-[#808080] max-w-sm">
            Computer Science & Engineering Student · Aspiring Full-Stack Developer building practical software.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#141414] text-[#B0B0B0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#262626] hover:border-[#F5E900] transition-all"
            aria-label="GitHub profile of Srivathsan V"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#141414] text-[#B0B0B0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#262626] hover:border-[#F5E900] transition-all"
            aria-label="LinkedIn profile of Srivathsan V"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="p-3 rounded-full bg-[#141414] text-[#B0B0B0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#262626] hover:border-[#F5E900] transition-all"
            aria-label="Send direct email to Srivathsan V"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Dynamic Year & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-center md:text-right">
          <p>
            © {currentYear} Srivathsan V. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#171717] hover:bg-[#F5E900] text-[#A0A0A0] hover:text-[#080808] border border-[#292929] hover:border-[#F5E900] transition-all font-bold"
            aria-label="Back to top of page"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
