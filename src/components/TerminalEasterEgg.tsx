import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, ChevronDown, ChevronUp, CornerDownLeft, Sparkles } from "lucide-react";
import { executeTerminalCommand } from "../utils/terminal";

export const TerminalEasterEgg: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "Srivathsan V Interactive Developer Terminal [v1.0.0]",
    "Type 'help' to see all available commands.",
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim();
    const result = executeTerminalCommand(cmd);

    if (result.clear) {
      setHistory([
        "Terminal cleared.",
        "Type 'help' to view command options.",
      ]);
    } else {
      setHistory((prev) => [
        ...prev,
        `> ${cmd}`,
        ...result.output,
      ]);
    }

    setInput("");
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#080808]" aria-label="Interactive Developer Terminal">
      <div className="max-w-4xl mx-auto">
        {/* Toggle Bar */}
        <div className="bg-[#141414] border-2 border-[#262626] rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-6 py-4 flex items-center justify-between bg-[#171717] hover:bg-[#1c1c1c] text-left transition-colors"
            aria-expanded={isOpen}
            aria-label="Toggle developer terminal Easter egg"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#080808] border border-[#F5E900]/50 text-[#F5E900] flex items-center justify-center">
                <TerminalIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-white font-black text-sm sm:text-base tracking-wide flex items-center gap-2">
                  <span>INTERACTIVE TERMINAL</span>
                  <span className="text-[10px] text-[#080808] bg-[#F5E900] px-2 py-0.5 rounded-full font-black">
                    EASTER EGG
                  </span>
                </span>
                <span className="text-xs text-[#888888] block">
                  {isOpen ? "Click to collapse command prompt" : "Click to launch safe command console (try 'help', 'whoami', 'projects')"}
                </span>
              </div>
            </div>

            <div className="text-[#F5E900]">
              {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </button>

          {/* Expanded Terminal Screen */}
          {isOpen && (
            <div className="p-6 bg-[#0c0c0c] border-t border-[#222222]">
              {/* Window Bar Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#222222] text-xs text-[#777777]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-[#F5E900]/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-[#A0A0A0]">
                    guest@srivathsan-portfolio: ~
                  </span>
                </div>
                <span className="text-[10px] text-[#555555]">
                  SANDBOXED SAFE COMMANDS ONLY
                </span>
              </div>

              {/* History output */}
              <div
                tabIndex={0}
                aria-label="Terminal output scroll area"
                className="max-h-64 overflow-y-auto space-y-1 font-mono text-xs text-[#D8D8D8] mb-4 pr-2 focus:outline-none focus:ring-1 focus:ring-[#F5E900]/50"
              >
                {history.map((line, idx) => (
                  <div
                    key={idx}
                    className={
                      line.startsWith(">")
                        ? "text-[#F5E900] font-black"
                        : line.startsWith("AVAILABLE") || line.startsWith("FEATURED") || line.startsWith("CORE")
                        ? "text-white font-bold"
                        : "text-[#B0B0B0]"
                    }
                  >
                    {line}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Command input form */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <span className="text-[#F5E900] font-mono text-xs font-black">
                  $
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="type command (e.g. help, about, skills, projects, clear)..."
                  className="flex-1 bg-transparent border-none text-xs text-white font-mono placeholder-[#555555] focus:outline-none"
                  aria-label="Terminal command prompt input"
                />
                <button
                  type="submit"
                  className="p-1.5 rounded-lg bg-[#1f1f1f] text-[#F5E900] hover:bg-[#F5E900] hover:text-[#080808] transition-colors"
                  aria-label="Execute command"
                >
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Quick Command Chips */}
              <div className="mt-4 pt-3 border-t border-[#1d1d1d] flex flex-wrap items-center gap-2">
                <span className="text-[10px] text-[#666666] uppercase font-bold">
                  Quick Run:
                </span>
                {["help", "whoami", "projects", "skills", "experience", "clear"].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => {
                      const res = executeTerminalCommand(quick);
                      if (res.clear) {
                        setHistory(["Terminal cleared."]);
                      } else {
                        setHistory((prev) => [...prev, `> ${quick}`, ...res.output]);
                      }
                    }}
                    className="px-2.5 py-1 rounded-md bg-[#191919] hover:bg-[#F5E900] text-[#A0A0A0] hover:text-[#080808] text-[11px] font-mono transition-colors"
                  >
                    {quick}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
