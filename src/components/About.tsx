import React from 'react';
import { Award, Briefcase, Users } from 'lucide-react';
import { PROFILE } from '../data/profile.ts';
import { WORK_EXPERIENCE } from '../data/experience.ts';
import { ACHIEVEMENTS, LEADERSHIP_ROLES } from '../data/credentials.ts';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 md:py-36 border-b border-[#1C1E1D]/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-9 mb-14 border-b border-[#1C1E1D]/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#476655] font-medium">
              Background & Perspective
            </span>
            <h2 className="text-3xl sm:text-[2.5rem] font-serif font-light text-[#1C1E1D] mt-2.5 leading-[1.18]">
              About Shreyansh
            </h2>
          </div>
          <p className="text-sm text-[#797E7A] max-w-md font-sans leading-[1.618]">
            Final-year Computer Science and Engineering student at {PROFILE.education.institution}.
            Focused on backend engineering, hybrid search, and applied AI systems.
          </p>
        </div>

        {/* Golden-Ratio 2-Column Content Split (7 / 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Story (Prose) */}
          <div className="lg:col-span-7 space-y-6 text-[#484C49] text-sm sm:text-base leading-[1.618]">
            <p className="text-lg sm:text-[1.25rem] text-[#1C1E1D] font-serif font-light leading-[1.55]">
              I am a final-year Computer Science and Engineering student at{' '}
              {PROFILE.education.institution} (GPA: {PROFILE.education.gpa}), focused on turning
              messy real-world data into dependable backend software.
            </p>

            <p>
              As a Software Engineering Intern at{' '}
              <strong className="text-[#1C1E1D] font-medium">
                Costipro Technologies (BONC Network)
              </strong>{' '}
              from July to November 2026, I developed Python, FastAPI, and SQL Server backend
              services across BONC Network’s AI platforms (
              <a
                href="https://boncnetwork.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#476655] underline underline-offset-4 decoration-[#476655]/40 hover:decoration-[#476655] calm-transition"
              >
                boncnetwork.com
              </a>
              ). My work spanned <strong className="text-[#1C1E1D] font-medium">BrochureIQ</strong>
              ’s document extraction and Groq LLM structuring pipeline, hybrid search upgrades on{' '}
              <strong className="text-[#1C1E1D] font-medium">BONC Search AI</strong>, and a React +
              FastAPI <strong className="text-[#1C1E1D] font-medium">Search AI Admin Dashboard</strong>{' '}
              for live relevance testing and versioned configuration management.
            </p>

            <p>
              Academically and in the community, I qualified{' '}
              <strong className="text-[#1C1E1D] font-medium">GATE 2026 (CS)</strong>, solved{' '}
              <strong className="text-[#1C1E1D] font-medium">300+ DSA problems in C++</strong> on
              LeetCode, served as a{' '}
              <strong className="text-[#1C1E1D] font-medium">
                Google Gemini Student Ambassador
              </strong>{' '}
              (“The Architect (Gold)” tier), and led visual design for technical workshops as{' '}
              <strong className="text-[#1C1E1D] font-medium">
                GeeksforGeeks Design & Creative Head
              </strong>{' '}
              at Mandsaur University.
            </p>

            <p>
              I value engineering restraint: choosing predictable primitives where reliability
              matters, designing explicit fallbacks around external AI APIs, and building calm,
              legible tools that stay easy to reason about long after the first commit.
            </p>

            {/* Quick Facts Strip */}
            <div className="pt-6 border-t border-[#1C1E1D]/8 flex flex-wrap items-center gap-6 text-xs text-[#797E7A]">
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#797E7A] mb-0.5">
                  Institution
                </span>
                <span className="text-[#1C1E1D] font-medium">{PROFILE.education.institution}</span>
              </div>
              <div aria-hidden="true" className="h-6 w-px bg-[#1C1E1D]/10" />
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#797E7A] mb-0.5">
                  Academic Status
                </span>
                <span className="text-[#1C1E1D] font-medium">
                  {PROFILE.education.shortDegree} ({PROFILE.education.period}) · GPA{' '}
                  {PROFILE.education.gpa}
                </span>
              </div>
              <div aria-hidden="true" className="h-6 w-px bg-[#1C1E1D]/10" />
              <div>
                <span className="block font-mono text-[10px] uppercase text-[#797E7A] mb-0.5">
                  Milestone
                </span>
                <span className="text-[#476655] font-medium">GATE 2026 Qualified (CS)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Experience, Leadership & Verified Milestones */}
          <div className="lg:col-span-5 space-y-6">
            {/* Industry Experience Box */}
            <div className="p-6 sm:p-7 rounded-2xl border border-[#1C1E1D]/8 bg-[#F6F2EC] dusk-card calm-transition">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#476655] font-medium mb-4 flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Industry Experience</span>
              </h3>

              <div className="space-y-5 text-xs">
                {WORK_EXPERIENCE.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className={idx > 0 ? 'pt-4 border-t border-[#1C1E1D]/6' : undefined}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-0.5">
                      <span className="text-sm font-medium text-[#1C1E1D]">
                        {exp.shortCompany}
                      </span>
                      <span className="font-mono text-[#797E7A] text-[11px] shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <span className="text-xs text-[#476655] font-mono block mb-2">
                      {exp.role} · {exp.location}
                    </span>
                    <p className="text-[#484C49] leading-[1.618]">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership & Community Box */}
            <div className="p-6 sm:p-7 rounded-2xl border border-[#1C1E1D]/8 bg-[#F6F2EC] dusk-card calm-transition">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#476655] font-medium mb-4 flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                <span>Leadership & Community</span>
              </h3>

              <div className="space-y-4 text-xs">
                {LEADERSHIP_ROLES.map((item, idx) => (
                  <div
                    key={item.id}
                    className={idx > 0 ? 'pt-3.5 border-t border-[#1C1E1D]/6' : undefined}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <span className="text-xs font-medium text-[#1C1E1D]">{item.role}</span>
                      <span className="font-mono text-[#797E7A] text-[10px] shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-[#484C49] leading-[1.618]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Achievements Box */}
            <div className="p-6 sm:p-7 rounded-2xl border border-[#1C1E1D]/8 bg-[#F6F2EC] dusk-card calm-transition">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#476655] font-medium mb-3.5 flex items-center gap-2">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Milestones</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-[#484C49]">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item.id} className="flex items-start gap-2.5 leading-[1.618]">
                    <span className="text-[#476655] font-mono font-medium mt-0.5">✓</span>
                    <span>
                      <strong className="text-[#1C1E1D] font-medium">{item.title}:</strong>{' '}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
