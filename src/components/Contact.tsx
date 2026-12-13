import React, { useState } from "react";
import { Mail, Github, Linkedin, Copy, Check, Send, ExternalLink, FileText, Download } from "lucide-react";
import { PROFILE } from "../data/profile";
import { formatClipboardFeedback } from "../utils/filter";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        success = true;
      }
    } catch {
      // Continue to execCommand fallback
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = PROFILE.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      setCopyFeedback(formatClipboardFeedback(true, PROFILE.email));
      setTimeout(() => {
        setCopied(false);
        setCopyFeedback("");
      }, 3000);
    } else {
      setCopied(false);
      setCopyFeedback(formatClipboardFeedback(false, PROFILE.email));
      setTimeout(() => setCopyFeedback(""), 4000);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject || "Collaboration / Project Inquiry"
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080808]"
      aria-label="Contact and Social Channels"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[#F5E900] text-xs sm:text-sm uppercase tracking-widest font-black mb-3">
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-white text-[clamp(2.2rem,5vw,4.2rem)] font-black tracking-tight leading-tight">
            LET'S BUILD <span className="text-[#F5E900]">SOMETHING.</span>
          </h2>
          <p className="text-[#A8A8A8] text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Interested in collaborating, discussing a project or sharing an opportunity? Let's connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Channels (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Primary Email Card */}
              <div className="bg-[#171717] p-7 rounded-[2rem] border-2 border-[#292929] hover:border-[#F5E900]/70 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black text-[#8E8E8E] uppercase tracking-wider">
                    PRIMARY EMAIL
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F5E900] hover:text-white transition-colors p-1"
                    aria-label="Copy email address to clipboard"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "COPIED" : "COPY"}</span>
                  </button>
                </div>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg sm:text-xl font-black text-white hover:text-[#F5E900] transition-colors break-all block mb-2"
                >
                  {PROFILE.email}
                </a>

                {copyFeedback && (
                  <p className="text-xs text-[#F5E900] mt-2 font-bold animate-pulse">
                    {copyFeedback}
                  </p>
                )}

                <p className="text-xs text-[#999999] mt-3">
                  Clicking opens your system mail client with a direct message draft.
                </p>
              </div>

              {/* GitHub Card */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] p-6 rounded-[2rem] border-2 border-[#242424] hover:border-[#F5E900]/60 transition-all flex items-center justify-between group block"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#1d1d1d] text-white group-hover:bg-[#F5E900] group-hover:text-[#080808] transition-colors">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-black text-base group-hover:text-[#F5E900] transition-colors">
                      GitHub
                    </h3>
                    <p className="text-xs text-[#8E8E8E]">@srivathsan26</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#777777] group-hover:text-[#F5E900] transition-colors" />
              </a>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#141414] p-6 rounded-[2rem] border-2 border-[#242424] hover:border-[#F5E900]/60 transition-all flex items-center justify-between group block"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#1d1d1d] text-white group-hover:bg-[#F5E900] group-hover:text-[#080808] transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-black text-base group-hover:text-[#F5E900] transition-colors">
                      LinkedIn
                    </h3>
                    <p className="text-xs text-[#8E8E8E]">in/srivathsan26</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#777777] group-hover:text-[#F5E900] transition-colors" />
              </a>

              {/* Resume Card (View in new tab + separate Download) */}
              <div className="bg-[#141414] p-6 rounded-[2rem] border-2 border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#1d1d1d] text-[#F5E900]">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-black text-base">Resume</h3>
                    <p className="text-xs text-[#8E8E8E]">PDF · Opens in new tab</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] font-black text-xs transition-all whitespace-nowrap"
                    aria-label="Open resume PDF in a new browser tab"
                  >
                    <span>VIEW</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download="Srivathsan_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1d1d1d] text-[#E0E0E0] hover:text-[#080808] hover:bg-[#F5E900] border border-[#303030] hover:border-[#F5E900] font-black text-xs transition-all whitespace-nowrap"
                    aria-label="Download resume PDF"
                    title="Download Resume PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Privacy notice banner */}
            <div className="p-4 rounded-2xl bg-[#111111] border border-[#222222] text-xs text-[#7A7A7A]">
              <p>
                <span className="text-[#B0B0B0] font-bold">Privacy Note: </span>
                Personal phone numbers and residential addresses are omitted for security. Direct correspondence is handled through verified professional email and LinkedIn.
              </p>
            </div>
          </div>

          {/* Transparent Mailto Message Composer (7 cols) */}
          <div className="lg:col-span-7 bg-[#141414] p-8 sm:p-10 rounded-[2.5rem] border-2 border-[#242424]">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-[#999999]">
                Composing here prepares an email in your default email client with your subject and details pre-filled.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-black uppercase text-[#B0B0B0] tracking-wider mb-2"
                >
                  Subject / Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Full-Stack Internship Opportunity / Project Collaboration"
                  className="w-full px-5 py-3.5 bg-[#1b1b1b] border-2 border-[#2a2a2a] rounded-2xl text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#F5E900] transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-black uppercase text-[#B0B0B0] tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a short note about the role, technical question, or project you'd like to collaborate on..."
                  className="w-full px-5 py-3.5 bg-[#1b1b1b] border-2 border-[#2a2a2a] rounded-2xl text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#F5E900] transition-colors resize-none"
                  required
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[11px] text-[#7A7A7A]">
                  Opens your email client directly (no fake submissions).
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] font-black text-sm sm:text-base tracking-wide transition-all shadow-[0_0_20px_rgba(245,233,0,0.3)] hover:shadow-[0_0_30px_rgba(245,233,0,0.6)]"
                >
                  <Send className="w-4 h-4" />
                  <span>DRAFT EMAIL</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
