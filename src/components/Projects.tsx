import React, { useState } from "react";
import { ExternalLink, Github, BookOpen, CheckCircle, ArrowRight } from "lucide-react";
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
            Two focused full-stack software applications exploring database architecture, role-based workflows, and web integrations.
          </p>
        </div>

        {/* Project Cards (Exactly 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {FEATURED_PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              className="group relative bg-[#171717] rounded-[2.5rem] p-7 sm:p-10 border-2 border-[#252525] hover:border-[#F5E900] transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_40px_rgba(245,233,0,0.2)] hover:-translate-y-1.5"
            >
              {/* Top Accent Pill and Status */}
              <div>
                <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                  <span className="text-xs font-black text-[#080808] bg-[#F5E900] px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                    PROJECT 0{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#A0A0A0] flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        proj.hostingStatus === "live"
                          ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                          : "bg-[#F5E900]"
                      }`}
                    />
                    {proj.hostingStatus === "live" ? "Live Deployment" : "Architecture Showcase"}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-[#F5E900] transition-colors mb-2 tracking-tight">
                  {proj.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F5E900]/90 font-bold mb-5">
                  {proj.badge}
                </p>

                {/* Short Description */}
                <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed mb-6">
                  {proj.shortDescription}
                </p>

                {/* Implemented feature bullets preview */}
                <div className="space-y-2 mb-8 bg-[#121212] p-4 sm:p-5 rounded-2xl border border-[#222222]">
                  <p className="text-[11px] font-black tracking-wider uppercase text-[#888888] mb-2">
                    HIGHLIGHTS & WORKFLOWS:
                  </p>
                  {proj.caseStudy.implementedFeatures.slice(0, 3).map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#B8B8B8]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#F5E900] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-[#1f1f1f] text-[#E0E0E0] border border-[#303030] font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenCaseStudy(proj)}
                  className="inline-flex items-center gap-2 text-white hover:text-[#F5E900] font-black text-sm tracking-wide transition-colors group/btn"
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
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] font-black text-xs sm:text-sm tracking-wide transition-all shadow-sm hover:shadow-[0_0_15px_rgba(245,233,0,0.4)]"
                      aria-label={`Open live project for ${proj.title}`}
                    >
                      <span>VIEW LIVE PROJECT</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full bg-[#1d1d1d] text-[#C0C0C0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#303030] hover:border-[#F5E900] transition-all"
                      aria-label={`View GitHub repository for ${proj.title}`}
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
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
