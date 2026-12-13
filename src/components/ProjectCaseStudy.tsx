import React, { useEffect, useRef } from "react";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle,
  Layers,
  Users,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Clock,
} from "lucide-react";
import type { ProjectData } from "../data/projects";

interface ProjectCaseStudyProps {
  project: ProjectData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const isInProgress = project.status === "Work in Progress";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl bg-[#121212] border-2 border-[#F5E900]/40 rounded-[2.5rem] p-6 sm:p-10 text-white shadow-[0_0_60px_rgba(245,233,0,0.2)] max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#1c1c1c] text-[#B0B0B0] hover:text-[#080808] hover:bg-[#F5E900] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F5E900]"
          aria-label="Close project case study modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="pr-12 mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="text-[#F5E900] text-xs font-black tracking-widest uppercase">
              DETAILED CASE STUDY
            </span>
            <span className="text-[#555555]">·</span>
            <span className="text-xs font-bold text-[#B0B0B0]">
              {project.projectType}
            </span>
            <span
              className={`text-[11px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider ${
                isInProgress
                  ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                  : "bg-emerald-400/15 text-emerald-300 border border-emerald-400/30"
              }`}
            >
              {project.status}
            </span>
          </div>

          <h2
            id="case-study-title"
            className="text-2xl sm:text-4xl font-black tracking-tight mb-2 text-white"
          >
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[#F5E900] font-bold">
            {project.badge}
          </p>
        </div>

        {/* Sole Developer Clarification Banner (DOSTATOK) */}
        {project.roleHighlight && (
          <div className="mb-6 p-5 rounded-2xl bg-[#F5E900]/10 border-2 border-[#F5E900]/50">
            <div className="flex items-center gap-2 text-[#F5E900] font-black text-sm sm:text-base mb-1.5">
              <UserCheck className="w-5 h-5 shrink-0" />
              <span>{project.roleHighlight}</span>
            </div>
            {project.roleClarification && (
              <p className="text-xs sm:text-sm text-[#E5E5E5] leading-relaxed">
                {project.roleClarification}
              </p>
            )}
          </div>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs text-[#888888] mr-2">TECH STACK:</span>
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-bold bg-[#1d1d1d] text-white border border-[#333333]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Deployment Status Note */}
        <div className="mb-8 p-4 rounded-2xl bg-[#171717] border border-[#2b2b2b] flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#F5E900] shrink-0" />
          <p className="text-xs sm:text-sm text-[#CCCCCC]">
            <span className="text-white font-bold">Hosting & Availability: </span>
            {project.hostingStatusNote}
          </p>
        </div>

        {/* Grid Content */}
        <div className="space-y-6 text-left">
          {/* Problem Statement */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
            <div className="flex items-center gap-2 mb-3 text-[#F5E900]">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base sm:text-lg font-black uppercase text-white">
                The Problem Addressed
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </div>

          {/* Target Users */}
          {project.caseStudy.targetUsers && (
            <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
              <div className="flex items-center gap-2 mb-3 text-[#F5E900]">
                <Users className="w-5 h-5" />
                <h3 className="text-base sm:text-lg font-black uppercase text-white">
                  Target Users & Access Roles
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
                {project.caseStudy.targetUsers}
              </p>
            </div>
          )}

          {/* Architecture */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
            <div className="flex items-center gap-2 mb-3 text-[#F5E900]">
              <Layers className="w-5 h-5" />
              <h3 className="text-base sm:text-lg font-black uppercase text-white">
                Technical Architecture
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
              {project.caseStudy.architecture}
            </p>
          </div>

          {/* Implemented Features */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
            <h3 className="text-base sm:text-lg font-black uppercase text-white mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900]" />
              {isInProgress
                ? "Modules Under Active Implementation (In Repository)"
                : "Implemented Features"}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.implementedFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CCCCCC]"
                >
                  <CheckCircle className="w-4 h-4 text-[#F5E900] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Planned Features (For In-Progress projects like Classory) */}
          {project.caseStudy.plannedFeatures &&
            project.caseStudy.plannedFeatures.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#161616] border border-dashed border-amber-400/40">
                <h3 className="text-base sm:text-lg font-black uppercase text-amber-300 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-300" />
                  Planned & Upcoming Roadmap (Not Yet Complete)
                </h3>
                <ul className="space-y-2.5">
                  {project.caseStudy.plannedFeatures.map((plan, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#C0C0C0]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0 mt-2" />
                      <span>{plan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Challenges & Lessons */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
            <h3 className="text-base sm:text-lg font-black uppercase text-white mb-2">
              Engineering Challenges & Lessons
            </h3>
            <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
              {project.caseStudy.challenges}
            </p>
          </div>

          {/* Future Plans */}
          <div className="p-6 rounded-2xl bg-[#181818] border border-[#262626]">
            <h3 className="text-base sm:text-lg font-black uppercase text-white mb-2">
              Next Steps & Improvements
            </h3>
            <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
              {project.caseStudy.futureImprovements}
            </p>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-10 pt-6 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] font-black text-sm transition-all shadow-[0_0_20px_rgba(245,233,0,0.3)]"
              >
                <span>OPEN LIVE PROJECT</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1e1e1e] text-white hover:text-[#080808] hover:bg-[#F5E900] border border-[#383838] hover:border-[#F5E900] font-black text-sm transition-all"
              >
                <Github className="w-4 h-4" />
                <span>VIEW REPOSITORY</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-[#191919] text-[#A0A0A0] hover:text-white font-bold text-sm transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
