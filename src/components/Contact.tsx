import React, { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Check,
  Copy,
  ArrowUpRight,
  Code2,
  AtSign,
  FileText,
} from 'lucide-react';
import { PROFILE } from '../data/profile.ts';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const socialChannels = [
    { ...PROFILE.links.linkedin, Icon: Linkedin },
    { ...PROFILE.links.github, Icon: Github },
    { ...PROFILE.links.leetcode, Icon: Code2 },
    { ...PROFILE.links.twitter, Icon: AtSign },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 md:py-36 border-b border-[#1C1E1D]/8 bg-[#FBF9F5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-9 mb-14 border-b border-[#1C1E1D]/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#476655] font-medium">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-[2.5rem] font-serif font-light text-[#1C1E1D] mt-2.5 leading-[1.18]">
              Let’s build something durable.
            </h2>
          </div>
          <p className="text-sm text-[#797E7A] max-w-md font-sans leading-[1.618]">
            {PROFILE.availability}
          </p>
        </div>

        {/* Contact Grid Card */}
        <div className="p-7 sm:p-12 rounded-2xl border border-[#1C1E1D]/10 bg-[#F5F1EB] dusk-card">
          <div className="max-w-2xl mb-10">
            <h3 className="text-2xl font-serif font-normal text-[#1C1E1D] mb-3">Direct Channels</h3>
            <p className="text-sm sm:text-base text-[#484C49] leading-[1.618]">
              {PROFILE.contactSummary}
            </p>
          </div>

          {/* Symmetrical 6-unit Grid: Email spans 2 cols + 4 social cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {/* Direct Email Channel */}
            <div className="sm:col-span-2 p-6 rounded-xl border border-[#1C1E1D]/8 bg-[#FBF9F5] dusk-card calm-transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#797E7A] mb-3.5">
                  <span>Direct Email</span>
                  <Mail className="w-3.5 h-3.5 text-[#476655]" />
                </div>
                <div className="text-sm sm:text-base font-mono text-[#1C1E1D] break-all select-all font-medium mb-4">
                  {PROFILE.email}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1C1E1D]/6">
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#476655] hover:text-[#3B5647] calm-transition"
                  >
                    <span>Write</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-[#1C1E1D]/20">
                    ·
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs text-[#797E7A] hover:text-[#1C1E1D] calm-transition"
                    aria-label="Copy email address to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#476655]" />
                        <span className="text-[#476655]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={onOpenResume}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#476655] hover:text-[#3B5647] calm-transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume ↗</span>
                </button>
              </div>
            </div>

            {/* Social Profile Channels (LinkedIn, GitHub, LeetCode, X) */}
            {socialChannels.map(({ id, label, category, handle, url, cta, Icon }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl border border-[#1C1E1D]/8 bg-[#FBF9F5] dusk-card calm-transition calm-lift hover:bg-[#F2ECE3] hover:border-[#1C1E1D]/16 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#797E7A] mb-3.5">
                    <span>{category}</span>
                    <Icon className="w-3.5 h-3.5 text-[#476655]" />
                  </div>
                  <div className="text-sm font-medium text-[#1C1E1D] mb-1">{label}</div>
                  <div className="text-xs text-[#797E7A] font-mono mb-4">{handle}</div>
                </div>

                <div className="pt-4 border-t border-[#1C1E1D]/6 flex items-center justify-between text-xs text-[#476655] font-medium">
                  <span>{cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 calm-transition" />
                </div>
              </a>
            ))}
          </div>

          {/* Closing Line */}
          <div className="pt-6 border-t border-[#1C1E1D]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#797E7A]">
            <p className="font-serif italic text-sm text-[#484C49]">{PROFILE.closingQuote}</p>
            <div className="font-mono text-[11px] text-[#476655] flex items-center gap-3">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>GATE 2026 Qualified (CS)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
