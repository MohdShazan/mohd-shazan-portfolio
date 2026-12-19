import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function downloadPlainTextResume() {
  const lines = [
    `${PROFILE.name} — AI Engineer`,
    `Email: ${PROFILE.email}`,
    `GitHub: ${PROFILE.github}`,
    `LinkedIn: ${PROFILE.linkedin}`,
    '',
    'SUMMARY',
    'AI Engineer specializing in LLM-powered agents and Retrieval-Augmented Generation (RAG) systems. Designs AI workflows from the ground up: prompt engineering, vector search, tool calling, and backend API integration.',
    '',
    'EXPERIENCE',
    ...EXPERIENCE.flatMap((exp) => [
      `${exp.role} | ${exp.company} (${exp.location}) | ${exp.period}`,
      ...exp.points.map((p) => `- ${p}`),
      '',
    ]),
    'EDUCATION',
    `${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period})`,
    '',
    'SKILLS',
    ...SKILL_GROUPS.map((g) => `${g.category}: ${g.skills.join(', ')}`),
    '',
    'PROJECTS',
    ...PROJECTS.flatMap((p) => [
      `${p.title} (${p.tags.join(', ')})`,
      `${p.description}`,
      `Repo: ${p.githubUrl}`,
      '',
    ]),
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer}`),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Mohd_Shazan_AI_Engineer_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mohd Shazan Resume"
      className="resume-print-root fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="resume-print-sheet relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#222222] bg-[#141414] text-[#F5F5F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div>
            <h2 className="text-[16px] font-bold text-white">Resume — {PROFILE.name}</h2>
            <p className="text-[12px] text-[#A3A3A0]">Print to PDF or download a plain-text copy</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={downloadPlainTextResume}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#FF6A2B]" />
              <span>.TXT</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-4 text-[13px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F5F5F4] cursor-pointer"
            >
              <Printer className="h-4 w-4 text-[#E8501A]" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#A3A3A0] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 space-y-6 text-[14px] leading-relaxed">
          <div className="border-b border-white/[0.08] pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-medium text-[#FF6A2B]">AI Engineer</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#A3A3A0]">
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span>github.com/MohdShazan</span>
              <span aria-hidden="true">·</span>
              <span>linkedin.com/in/mohdshazan</span>
            </div>
          </div>

          <section>
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#FF6A2B]">
              Experience
            </h3>
            <div className="mt-3 space-y-4">
              {EXPERIENCE.map((item) => (
                <div key={item.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold">
                      {item.role} <span className="text-[#A3A3A0] font-normal">— {item.company}</span>
                    </div>
                    <span className="font-mono text-[12px] text-[#A3A3A0] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-[12px] text-[#A3A3A0]">{item.location}</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] text-[#D4D4D1]">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#FF6A2B]">
              Education
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-semibold">{EDUCATION.degree}</span>
                <span className="text-[#A3A3A0]"> — {EDUCATION.institution}</span>
              </div>
              <span className="font-mono text-[12px] text-[#A3A3A0] tabular-nums">
                {EDUCATION.period}
              </span>
            </div>
          </section>

          <section>
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#FF6A2B]">
              Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-[13px]">
              {SKILL_GROUPS.map((group) => (
                <p key={group.category}>
                  <span className="font-semibold">{group.category}: </span>
                  <span className="text-[#D4D4D1]">{group.skills.join(', ')}</span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-[#FF6A2B]">
              Selected Projects
            </h3>
            <div className="mt-2 space-y-3 text-[13px]">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <span className="font-semibold">{project.title}</span>{' '}
                  <span className="text-[#A3A3A0]">({project.tags.join(' · ')})</span>
                  <p className="mt-0.5 text-[#D4D4D1]">{project.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
