import { useState } from 'react';
import {
  ArrowRight,
  Database,
  FileText,
  MessageSquare,
  RefreshCw,
  Search,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.visualKind === 'gemspeak' && !imgError) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101010]">
        <img
          src={project.attachedScreenshot}
          alt="GemSpeak multi-PDF question-answering application screenshot"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-[#141414]/15"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (project.visualKind === 'rag') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E0E0E] p-5 sm:p-6">
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#FF6A2B]/14 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A3A3A0]">
          <span>rag-from-scratch</span>
          <span className="text-[#FF6A2B]">pipeline.py</span>
        </div>

        <div className="relative my-auto grid grid-cols-4 items-center gap-2 py-4">
          {[
            { icon: FileText, label: 'Chunk' },
            { icon: Sparkles, label: 'Embed' },
            { icon: Search, label: 'FAISS' },
            { icon: MessageSquare, label: 'Answer' },
          ].map((step, idx) => (
            <div key={step.label} className="relative flex flex-col items-center gap-2">
              <div
                className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  idx === 2 || idx === 3
                    ? 'border-[#FF6A2B]/50 bg-[#FF6A2B]/12 text-[#FF6A2B]'
                    : 'border-white/10 bg-white/[0.04] text-[#E5E5E3]'
                }`}
              >
                <step.icon className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-medium text-[#D4D4D1]">{step.label}</span>
              {idx < 3 && (
                <ArrowRight
                  className="pointer-events-none absolute -right-2.5 top-3.5 h-3.5 w-3.5 text-[#525252]"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5">
          <div className="truncate font-mono text-[11px] text-[#A3A3A0]">
            top_k=4 · cosine_similarity
          </div>
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#FF6A2B] to-[#E8501A]" />
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === 'agent') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E0E0E] p-5 sm:p-6">
        <div
          className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#FF6A2B]/14 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A3A3A0]">
          <span>social-media-ai-agent</span>
          <span className="text-[#FF6A2B]">loop.ts</span>
        </div>

        <div className="relative my-auto grid grid-cols-2 gap-2.5 py-3">
          {[
            { num: '01', title: 'Plan', desc: 'Select topic & format' },
            { num: '02', title: 'Generate', desc: 'Draft tailored post' },
            { num: '03', title: 'Publish', desc: 'Ship autonomously' },
            { num: '04', title: 'Refine', desc: 'Learn from engagement' },
          ].map((node, i) => (
            <div
              key={node.num}
              className={`rounded-xl border p-3 transition-colors duration-300 ${
                i === 3
                  ? 'border-[#FF6A2B]/45 bg-[#FF6A2B]/10'
                  : 'border-white/[0.08] bg-white/[0.03]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#FF6A2B] tabular-nums">
                  {node.num}
                </span>
                {i === 3 && <RefreshCw className="h-3 w-3 text-[#FF6A2B]" aria-hidden="true" />}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-white">{node.title}</div>
              <div className="mt-0.5 text-[11px] text-[#A3A3A0]">{node.desc}</div>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between font-mono text-[11px] text-[#A3A3A0]">
          <span>Zero agent frameworks</span>
          <span className="text-[#D4D4D1]">Self-improving loop</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E0E0E] p-5 sm:p-6">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6A2B]/12 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A3A3A0]">
        <span>AI-Memory-Assistant</span>
        <span className="text-[#FF6A2B]">supabase</span>
      </div>

      <div className="relative my-auto space-y-2.5 py-3">
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
          <UserCheck className="h-4 w-4 shrink-0 text-[#FF6A2B]" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-semibold text-white">Authenticated Session</div>
            <div className="truncate text-[11px] text-[#A3A3A0]">
              Retains multi-turn preferences &amp; context
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-[#FF6A2B]/35 bg-[#FF6A2B]/[0.08] px-3.5 py-2.5">
          <Database className="h-4 w-4 shrink-0 text-[#FF6A2B]" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-semibold text-white">Long-Term Memory Store</div>
            <div className="truncate text-[11px] text-[#D4D4D1]">
              Supabase storage · schema migrations
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-center font-mono text-[10px] text-[#A3A3A0]">
            messages
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-center font-mono text-[10px] text-[#FF6A2B]">
            memories
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-center font-mono text-[10px] text-[#A3A3A0]">
            auth.users
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[11px] text-[#A3A3A0]">
        <span>React · TypeScript</span>
        <span className="text-[#D4D4D1]">Persistent context</span>
      </div>
    </div>
  );
}
