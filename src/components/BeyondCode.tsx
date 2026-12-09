import React from "react";
import { Camera, Eye, Sun, Aperture, Sparkles } from "lucide-react";

export const BeyondCode: React.FC = () => {
  return (
    <section
      id="beyond-code"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Personal Interests and Photography"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
            <span>CREATIVE PERSPECTIVE</span>
          </div>
          <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
            BEYOND <span className="text-[#F5E900]">THE CODE.</span>
          </h2>
        </div>

        {/* Content Card */}
        <div className="bg-[#141414] rounded-[2.5rem] border-2 border-[#252525] p-8 sm:p-12 relative overflow-hidden">
          {/* Subtle yellow gradient background */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F5E900]/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Narrative (7 cols) */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 text-[#F5E900] bg-[#1f1f1f] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                <Camera className="w-4 h-4" />
                <span>PHOTOGRAPHY ENTHUSIAST</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Seeing the World Through Light, Geometry & Composition.
              </h3>

              <p className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">
                Outside of software engineering and programming, I am an avid photography enthusiast. Framing scenes through a lens has sharpened my sensitivity to visual hierarchy, color harmony, and negative space.
              </p>

              <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed">
                Whether capturing architectural angles, street moments, or dramatic shadows, the discipline of waiting for the right moment directly translates into how I approach building digital interfaces: intentional, uncluttered, and human-centered.
              </p>

              {/* Three aesthetic pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#252525]">
                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-[#2e2e2e]">
                  <Aperture className="w-5 h-5 text-[#F5E900] mb-2" />
                  <h4 className="text-white font-bold text-sm mb-1">Depth of Field</h4>
                  <p className="text-xs text-[#8E8E8E]">Focusing viewer attention on what truly matters.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-[#2e2e2e]">
                  <Sun className="w-5 h-5 text-[#F5E900] mb-2" />
                  <h4 className="text-white font-bold text-sm mb-1">Natural Light</h4>
                  <p className="text-xs text-[#8E8E8E]">Leveraging contrast and illumination without artificial clutter.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-[#2e2e2e]">
                  <Eye className="w-5 h-5 text-[#F5E900] mb-2" />
                  <h4 className="text-white font-bold text-sm mb-1">Spatial Balance</h4>
                  <p className="text-xs text-[#8E8E8E]">Harmonious proportions, rule of thirds, and rhythmic pacing.</p>
                </div>
              </div>
            </div>

            {/* Right Abstract Artistic Framing Graphic (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-[2rem] bg-[#0c0c0c] border-2 border-[#2b2b2b] p-6 flex flex-col justify-between overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)]">
                {/* Viewfinder crosshairs and overlay */}
                <div className="flex justify-between items-center text-[#F5E900] text-xs font-mono">
                  <span>[REC] 4K RAW</span>
                  <span>f/1.8 · 1/250s · ISO 100</span>
                </div>

                {/* Abstract graphic aperture element */}
                <div className="my-auto relative flex items-center justify-center py-6">
                  <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#F5E900]/40 flex items-center justify-center animate-spin [animation-duration:35s]">
                    <div className="w-24 h-24 rounded-full border border-[#F5E900]/70 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#F5E900]/20 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-[#F5E900] shadow-[0_0_12px_#F5E900]" />
                      </div>
                    </div>
                  </div>
                  {/* Viewfinder bracket corners */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#F5E900]" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#F5E900]" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#F5E900]" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#F5E900]" />
                </div>

                <div className="text-center pt-3 border-t border-[#222222]">
                  <p className="text-xs text-[#E0E0E0] font-black tracking-wider uppercase">
                    COMPOSITION & PERSPECTIVE
                  </p>
                  <p className="text-[11px] text-[#707070] mt-0.5">
                    Creative expression informing UI craft
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
