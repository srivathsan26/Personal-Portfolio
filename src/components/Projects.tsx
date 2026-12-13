import React, { useState } from "react";
import {
  ExternalLink,
  Github,
  BookOpen,
  CheckCircle,
  ArrowRight,
  UserCheck,
  Laptop,
  Clock,
} from "lucide-react";
import { FEATURED_PROJECTS, type ProjectData } from "../data/projects";
import { ProjectCaseStudy } from "./ProjectCaseStudy";

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenCaseStudy = (project: ProjectData) => {
    setActiveProject(project);
    setModalOpen(true);
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Featured Projects"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
              <span>PRACTICAL IMPLEMENTATIONS</span>
            </div>
            <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
              FEATURED <span className="text-[#F5E900]">PROJECTS.</span>
            </h2>
          </div>
          <p className="text-[#A0A0A0] text-sm sm:text-base max-w-md">
            Full-stack software applications I independently designed and built, alongside an active personal platform in progress.
          </p>
        </div>

        {/* Project Cards (3 Projects: 2 Completed + 1 In Progress) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {FEATURED_PROJECTS.map((proj, idx) => {
            const isInProgress = proj.status === "Work in Progress";
            const isThirdTabletSpan =
              idx === 2 ? "md:col-span-2 xl:col-span-1" : "";

            return (
              <div
                key={proj.id}
                className={`group relative rounded-[2.5rem] p-7 sm:p-8 border-2 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${isThirdTabletSpan} ${
                  isInProgress
                    ? "bg-[#121212] border-dashed border-[#F5E900]/40 hover:border-[#F5E900] hover:shadow-[0_0_35px_rgba(245,233,0,0.15)]"
                    : "bg-[#171717] border-[#252525] hover:border-[#F5E900] hover:shadow-[0_0_40px_rgba(245,233,0,0.2)]"
                }`}
              >
                <div>
                  {/* Top Badge and Status */}
                  <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                    <span
                      className={`text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider ${
                        isInProgress
                          ? "bg-[#222222] text-[#F5E900] border border-[#F5E900]/50"
                          : "bg-[#F5E900] text-[#080808]"
                      }`}
                    >
                      PROJECT 0{idx + 1}
                    </span>

                    <span
                      className={`text-xs font-bold flex items-center gap-2 px-3 py-1 rounded-full ${
                        isInProgress
                          ? "bg-amber-400/15 text-amber-300 border border-amber-400/30"
                          : "bg-emerald-400/10 text-emerald-300 border border-emerald-400/25"
                      }`}
                    >
                      {isInProgress ? (
                        <Clock className="w-3.5 h-3.5 text-amber-300" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      )}
                      <span>{proj.status}</span>
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#F5E900] transition-colors mb-2 tracking-tight leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5E900]/90 font-bold mb-4">
                    {proj.badge}
                  </p>

                  {/* Sole Developer Highlight (DOSTATOK) */}
                  {proj.roleHighlight && (
                    <div className="mb-4 p-3.5 rounded-2xl bg-[#F5E900]/10 border border-[#F5E900]/45">
                      <div className="flex items-center gap-2 text-[#F5E900] text-xs font-black tracking-wide">
                        <UserCheck className="w-4 h-4 shrink-0" />
                        <span>{proj.roleHighlight}</span>
                      </div>
                      <p className="text-[11px] text-[#D8D8D8] mt-1 leading-snug">
                        Recorded as a team academically on paper only; built 100% independently by me.
                      </p>
                    </div>
                  )}

                  {/* Short Description */}
                  <p className="text-sm text-[#C0C0C0] leading-relaxed mb-5">
                    {proj.shortDescription}
                  </p>

                  {/* Implemented feature bullets preview */}
                  <div className="space-y-2 mb-6 bg-[#111111] p-4 rounded-2xl border border-[#222222]">
                    <p className="text-[11px] font-black tracking-wider uppercase text-[#888888] mb-2">
                      {isInProgress ? "ACTIVE & PLANNED SCOPE:" : "KEY FEATURES:"}
                    </p>
                    {proj.caseStudy.implementedFeatures
                      .slice(0, 3)
                      .map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-[#B8B8B8]"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-[#F5E900] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                  </div>

                  {/* Hosting / Run Mode Note */}
                  {proj.hostingStatus === "local" && (
                    <div className="mb-5 flex items-center gap-2 text-xs text-[#A8A8A8]">
                      <Laptop className="w-3.5 h-3.5 text-[#F5E900] shrink-0" />
                      <span>Locally runnable application (source on GitHub)</span>
                    </div>
                  )}

                  {proj.hostingStatus === "in-progress" && (
                    <div className="mb-5 flex items-center gap-2 text-xs text-amber-300/90">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>Work in Progress — active build, not yet production-ready</span>
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#1f1f1f] text-[#E0E0E0] border border-[#303030] font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-5 border-t border-[#262626] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenCaseStudy(proj)}
                    className="inline-flex items-center gap-2 text-white hover:text-[#F5E900] font-black text-xs sm:text-sm tracking-wide transition-colors group/btn"
                  >
                    <BookOpen className="w-4 h-4 text-[#F5E900]" />
                    <span>CASE STUDY</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform text-[#F5E900]" />
                  </button>

                  <div className="flex items-center gap-2">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] font-black text-xs tracking-wide transition-all shadow-sm hover:shadow-[0_0_15px_rgba(245,233,0,0.4)]"
                        aria-label={`Open live project for ${proj.title}`}
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1d1d1d] text-[#E0E0E0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#303030] hover:border-[#F5E900] text-xs font-black transition-all"
                        aria-label={`View GitHub repository for ${proj.title}`}
                        title="View GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                        {!proj.liveUrl && <span>GITHUB</span>}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudy
        project={activeProject}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};
