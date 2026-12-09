import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { BeyondCode } from "./components/BeyondCode";
import { TerminalEasterEgg } from "./components/TerminalEasterEgg";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-['Titan_One',sans-serif]">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Landmarks */}
      <main className="flex-1 w-full" id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Experience />
        <BeyondCode />
        <TerminalEasterEgg />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
