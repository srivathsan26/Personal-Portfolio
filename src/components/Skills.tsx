import React, { useState } from "react";
import { Search, Info, Sparkles, X } from "lucide-react";
import { ALL_SKILLS, SKILLS_CATEGORIES, type SkillItem } from "../data/skills";
import { filterSkills } from "../utils/filter";

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const displayedSkills = filterSkills(ALL_SKILLS, selectedCategory, searchQuery);

  const getStatusBadgeStyle = (status: SkillItem["status"]) => {
    switch (status) {
      case "Project Experience":
        return "bg-[#F5E900] text-[#080808]";
      case "Practising":
        return "bg-[#252525] text-white border border-[#444444]";
      case "Learning":
        return "bg-[#1b1b1b] text-[#B0B0B0] border border-[#333333]";
    }
  };

  // Group displayed skills cleanly by category
  const categoryOrder = SKILLS_CATEGORIES.filter((c) => c.id !== "all");
  const groupedSections = categoryOrder
    .map((cat) => ({
      id: cat.id,
      label: cat.label,
      items: displayedSkills.filter((s) => s.category === cat.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Technical Skills and Technologies"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
              <span>STACK & CAPABILITIES</span>
            </div>
            <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
              MY <span className="text-[#F5E900]">TOOLKIT.</span>
            </h2>
          </div>
          <p className="text-[#A0A0A0] text-sm sm:text-base max-w-md">
            Organised by domain, distinguishing hands-on project experience from practising and learning-level familiarity.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 bg-[#141414] p-3 sm:p-4 rounded-3xl border border-[#242424]">
          {/* Category Tabs */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none"
            role="tablist"
            aria-label="Skill Categories"
          >
            {SKILLS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-black whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#F5E900] text-[#080808] shadow-[0_0_15px_rgba(245,233,0,0.3)]"
                    : "text-[#B0B0B0] hover:text-white hover:bg-[#1f1f1f]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full pl-9 pr-8 py-2 bg-[#1b1b1b] border border-[#2e2e2e] rounded-full text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#F5E900] transition-colors"
              aria-label="Filter skills by keyword"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] hover:text-white"
                aria-label="Clear search query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-10 text-xs text-[#A0A0A0]">
          <span className="text-[#777777] uppercase font-bold tracking-wider">
            PROFICIENCY KEY:
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#F5E900] text-[#080808]">
              Project Experience
            </span>
            <span>Applied in full-stack builds</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#252525] text-white border border-[#444444]">
              Practising
            </span>
            <span>Coursework & ongoing practice</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#1b1b1b] text-[#B0B0B0] border border-[#333333]">
              Learning
            </span>
            <span>Active study & exploration</span>
          </span>
        </div>

        {/* Active Skill Insight Callout */}
        {activeSkill && (
          <div className="mb-10 p-6 rounded-3xl bg-[#171717] border-2 border-[#F5E900]/60 flex items-start justify-between gap-4 shadow-[0_0_25px_rgba(245,233,0,0.15)] animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#080808] text-[#F5E900] shrink-0 mt-0.5">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="text-white text-lg font-black">{activeSkill.name}</h3>
                  <span
                    className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${getStatusBadgeStyle(
                      activeSkill.status
                    )}`}
                  >
                    {activeSkill.status}
                  </span>
                  <span className="text-xs text-[#888888]">
                    ({activeSkill.categoryLabel})
                  </span>
                </div>
                <p className="text-sm text-[#D0D0D0] leading-relaxed">
                  {activeSkill.note}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="p-1 rounded-lg text-[#888888] hover:text-white hover:bg-[#222222]"
              aria-label="Dismiss skill detail box"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Category-Organized Skills */}
        {groupedSections.length === 0 ? (
          <div className="p-10 rounded-3xl bg-[#141414] border border-[#242424] text-center text-[#A0A0A0]">
            <p className="text-base text-white font-bold mb-2">
              No technologies matched "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-2 px-5 py-2 rounded-full bg-[#F5E900] text-[#080808] text-xs font-black"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedSections.map((group) => (
              <div
                key={group.id}
                className="bg-[#111111] rounded-[2.2rem] p-6 sm:p-8 border border-[#222222]"
              >
                <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-[#222222]">
                  <h3 className="text-xl sm:text-2xl font-black text-[#F5E900] tracking-tight flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900]" />
                    <span>{group.label}</span>
                  </h3>
                  <span className="text-xs text-[#888888] font-bold">
                    {group.items.length} {group.items.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((skill) => {
                    const isSelected = activeSkill?.name === skill.name;
                    return (
                      <button
                        type="button"
                        key={skill.name}
                        onClick={() => setActiveSkill(isSelected ? null : skill)}
                        className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between group ${
                          isSelected
                            ? "bg-[#1e1e1e] border-[#F5E900] shadow-[0_0_25px_rgba(245,233,0,0.25)]"
                            : "bg-[#161616] border-[#242424] hover:border-[#F5E900]/50 hover:bg-[#1a1a1a]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <h4 className="text-base sm:text-lg font-black text-white group-hover:text-[#F5E900] transition-colors">
                              {skill.name}
                            </h4>
                            <Info className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#F5E900] shrink-0 transition-colors" />
                          </div>

                          <span
                            className={`inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full tracking-wider uppercase mb-3 ${getStatusBadgeStyle(
                              skill.status
                            )}`}
                          >
                            {skill.status}
                          </span>

                          <p className="text-xs text-[#A8A8A8] leading-relaxed">
                            {skill.note}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
