import React, { useState } from "react";
import { Search, Info, CheckCircle2, Sparkles, X } from "lucide-react";
import { ALL_SKILLS, SKILLS_CATEGORIES, type SkillItem } from "../data/skills";
import { filterSkills } from "../utils/filter";

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const displayedSkills = filterSkills(ALL_SKILLS, selectedCategory, searchQuery);

  const getStatusBadgeStyle = (status: SkillItem["status"]) => {
    switch (status) {
      case "Used in projects":
        return "bg-[#F5E900] text-[#080808]";
      case "Practising":
        return "bg-[#252525] text-white border border-[#444444]";
      case "Learning":
        return "bg-[#1b1b1b] text-[#B0B0B0] border border-[#333333]";
    }
  };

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
            Technologies and tools practiced across coursework and full-stack projects, transparently labeled with honest status badges.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 bg-[#141414] p-3 sm:p-4 rounded-3xl border border-[#242424]">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none" role="tablist">
            {SKILLS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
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
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full pl-9 pr-4 py-2 bg-[#1b1b1b] border border-[#2e2e2e] rounded-full text-xs text-white placeholder-[#777777] focus:outline-none focus:border-[#F5E900] transition-colors"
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

        {/* Active Skill Insight Callout (When a user clicks any skill node) */}
        {activeSkill && (
          <div className="mb-8 p-6 rounded-3xl bg-[#171717] border-2 border-[#F5E900]/60 flex items-start justify-between gap-4 shadow-[0_0_25px_rgba(245,233,0,0.15)] animate-in fade-in duration-200">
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

        {/* Interactive Bubble Constellation / Grid of Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-14">
          {displayedSkills.map((skill) => {
            const isSelected = activeSkill?.name === skill.name;
            return (
              <button
                type="button"
                key={skill.name}
                onClick={() => setActiveSkill(isSelected ? null : skill)}
                className={`text-left p-5 rounded-3xl border-2 transition-all duration-200 flex flex-col justify-between group ${
                  isSelected
                    ? "bg-[#1e1e1e] border-[#F5E900] shadow-[0_0_25px_rgba(245,233,0,0.25)] scale-[1.02]"
                    : "bg-[#141414] border-[#222222] hover:border-[#F5E900]/50 hover:bg-[#181818]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs text-[#888888] font-bold">
                      {skill.categoryLabel}
                    </span>
                    <span
                      className={`text-[10px] font-black px-2.5 py-0.5 rounded-full tracking-wider uppercase ${getStatusBadgeStyle(
                        skill.status
                      )}`}
                    >
                      {skill.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-white group-hover:text-[#F5E900] transition-colors mb-2">
                    {skill.name}
                  </h3>

                  <p className="text-xs text-[#A8A8A8] leading-relaxed line-clamp-2">
                    {skill.note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#202020] flex items-center justify-between text-[11px] text-[#707070] group-hover:text-[#F5E900] transition-colors">
                  <span>Click for context</span>
                  <Info className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Ordinary Semantic Readable Text List (Full accessibility guarantee) */}
        <div className="p-8 rounded-[2.5rem] bg-[#121212] border border-[#242424]">
          <h3 className="text-white text-lg font-black tracking-tight mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900]" />
            FULL ACCESSIBLE DIRECTORY (SCREEN-READER FRIENDLY)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-[#B0B0B0]">
            <div>
              <h4 className="text-[#F5E900] font-black mb-2 uppercase tracking-wider">Frontend</h4>
              <ul className="space-y-1">
                <li>• HTML — Semantic markup, standards & accessibility landmarks</li>
                <li>• CSS — Responsive styling, Tailwind, Flexbox & CSS Grid</li>
                <li>• JavaScript — ES6+, async fetching & DOM client state</li>
                <li>• React — Modern component hooks & SPAs (PCBMS)</li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#F5E900] font-black mb-2 uppercase tracking-wider">Backend & Systems</h4>
              <ul className="space-y-1">
                <li>• Django — Python REST APIs & auth services (PCBMS)</li>
                <li>• Python — Scripting, data utilities & core algorithms</li>
                <li>• PHP — Server sessions & MySQL connections (Kanthazon)</li>
                <li>• Java — Object-oriented architecture & systems fundamentals</li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#F5E900] font-black mb-2 uppercase tracking-wider">Databases</h4>
              <ul className="space-y-1">
                <li>• MySQL — Relational schemas, transactions & foreign keys</li>
                <li>• SQL — Complex querying, joins & index optimization</li>
                <li>• Database Design — Normalization & schema constraints</li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#F5E900] font-black mb-2 uppercase tracking-wider">Tools & Deployment</h4>
              <ul className="space-y-1">
                <li>• Git & GitHub — Version control & repository tracking</li>
                <li>• VS Code — Primary development and debugging environment</li>
                <li>• XAMPP — Local Apache, PHP & MariaDB stack</li>
                <li>• Vercel, Netlify & InfinityFree — Web hosting platforms</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="text-[#F5E900] font-black mb-2 uppercase tracking-wider">Areas of Interest</h4>
              <p className="leading-relaxed">
                Actively learning and exploring: Artificial Intelligence & Machine Learning, Cloud Computing architectures, Data Science pipelines, DevOps deployment automation, and Cybersecurity fundamentals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
