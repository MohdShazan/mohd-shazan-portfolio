import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Mail,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FOCUS_AREAS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TOOL_STRIP,
  type ProjectItem,
} from './data/portfolio';
import { ActionPill } from './components/ActionPill';
import { GitHubIcon, LinkedInIcon, ToolIcon } from './components/BrandIcons';
import { HeroTopBar, StickyNavbar } from './components/Navbar';
import { ProjectVisual } from './components/ProjectVisual';
import { ResumeModal } from './components/ResumeModal';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isroModalOpen, setIsroModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Track sticky navbar visibility & active nav link on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'certifications', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id;
          setActiveSection(id === 'contact' ? 'certifications' : id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Gentle scroll-reveal animations (respects prefers-reduced-motion via CSS)
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F4] selection:bg-[#FF6A2B] selection:text-white">
      <StickyNavbar
        activeSection={activeSection}
        scrolled={scrolled}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main>
        {/* 1. HERO SECTION — Inset Rounded Fluted Glass Gradient Panel */}
        <section id="home" className="p-2.5 sm:p-4 lg:p-5">
          <div className="hero-flame-panel relative mx-auto flex min-h-[calc(100svh-1.25rem)] max-w-[1400px] flex-col justify-between overflow-hidden rounded-[28px] lg:rounded-[36px] px-5 pt-5 pb-7 sm:px-8 sm:pt-7 sm:pb-9 lg:min-h-[min(860px,calc(100svh-2.5rem))] lg:px-12 lg:pt-8 lg:pb-10 shadow-[0_30px_90px_-40px_rgba(232,80,26,0.38)]">
            {/* Ambient dark vignette + vertical fluted glass texture */}
            <div className="panel-vignette absolute inset-0 z-[2]" aria-hidden="true" />
            <div className="fluted-glass absolute inset-0 z-[12]" aria-hidden="true" />

            {/* Desktop Center-Right Silhouette Portrait (Blended into gradient) */}
            {!heroImgError && (
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 top-8 z-[4] hidden md:flex items-end justify-center lg:left-[12%] lg:right-[6%]"
                aria-hidden="true"
              >
                <div className="relative h-full w-[min(560px,54vw)] lg:w-[min(610px,46vw)]">
                  <img
                    src={PROFILE.heroImage}
                    alt="Portrait silhouette of Mohd Shazan, AI Engineer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover object-[center_18%] opacity-95"
                    style={{
                      maskImage:
                        'radial-gradient(ellipse 74% 84% at 50% 44%, #000 50%, rgba(0,0,0,0.45) 74%, transparent 100%)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 74% 84% at 50% 44%, #000 50%, rgba(0,0,0,0.45) 74%, transparent 100%)',
                    }}
                  />
                  {/* Soft lower fade so portrait melts seamlessly behind focus strip */}
                  <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#0D0A09]/95 via-[#0D0A09]/45 to-transparent" />
                </div>
              </div>
            )}

            {/* Top Bar inside Hero Panel */}
            <HeroTopBar activeSection={activeSection} setMobileOpen={setMobileOpen} />

            {/* Center Content Grid */}
            <div className="relative z-20 my-auto grid grid-cols-1 items-center gap-7 py-8 md:grid-cols-12 md:gap-6 md:py-12 lg:py-14">
              {/* Mobile Top Portrait Stack */}
              {!heroImgError && (
                <div className="mx-auto w-[min(280px,78vw)] md:hidden">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px]">
                    <img
                      src={PROFILE.heroImage}
                      alt="Portrait silhouette of Mohd Shazan, AI Engineer"
                      onError={() => setHeroImgError(true)}
                      className="h-full w-full object-cover object-[center_18%]"
                      style={{
                        maskImage:
                          'radial-gradient(ellipse 84% 88% at 50% 45%, #000 56%, rgba(0,0,0,0.45) 80%, transparent 100%)',
                        WebkitMaskImage:
                          'radial-gradient(ellipse 84% 88% at 50% 45%, #000 56%, rgba(0,0,0,0.45) 80%, transparent 100%)',
                      }}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A0D09]/85 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              )}

              {/* Left Headline & Buttons */}
              <div className="md:col-span-6 lg:col-span-5">
                <p className="text-[15px] sm:text-[17px] font-medium tracking-[-0.01em] text-white/90">
                  {PROFILE.greeting}
                </p>
                <h1 className="mt-2 text-[clamp(3.3rem,7.2vw,6.1rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-white">
                  {PROFILE.roleLine1}
                  <br />
                  {PROFILE.roleLine2}
                </h1>

                {/* Mobile Tagline inline below headline */}
                <div className="mt-5 md:hidden">
                  <p className="text-[18px] font-bold tracking-[-0.02em] text-white">
                    {PROFILE.tagline}
                  </p>
                  <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-white/80">
                    {PROFILE.heroSummary}
                  </p>
                </div>

                {/* Primary Hero CTAs */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <ActionPill
                    href="#projects"
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    View Projects
                  </ActionPill>
                  <ActionPill
                    onClick={() => setResumeOpen(true)}
                    variant="glass"
                    size="md"
                    icon="custom"
                    customIcon={<Download className="h-4 w-4" />}
                    className="w-full sm:w-auto"
                  >
                    Download Resume
                  </ActionPill>
                </div>

                {/* Subtle Social Links */}
                <div className="mt-6 flex items-center gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/85 backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/85 backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email to Mohd Shazan"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/85 backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Tagline Column (Tablet/Desktop) */}
              <div className="hidden md:col-span-6 md:flex md:flex-col md:items-end md:text-left lg:col-span-4 lg:col-start-9">
                <div className="max-w-[260px]">
                  <p className="text-[clamp(1.25rem,2vw,1.65rem)] font-bold leading-[1.2] tracking-[-0.025em] text-white">
                    {PROFILE.tagline}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                    {PROFILE.heroSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 4 Numbered Focus Areas */}
            <div className="relative z-20 border-t border-white/15 pt-5 sm:pt-6">
              <div className="grid grid-cols-2 gap-x-5 gap-y-4 lg:grid-cols-4 lg:gap-6">
                {FOCUS_AREAS.map((area) => (
                  <div key={area.num} className="flex flex-col gap-1">
                    <span className="font-mono text-[12px] font-medium text-[#FF9261] tabular-nums">
                      {area.num}
                    </span>
                    <span className="text-[14px] sm:text-[15px] font-semibold text-white">
                      {area.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LOGO STRIP — Static row on laptop, smooth marquee on phone/tablet */}
        <section
          aria-label="Core technologies"
          className="border-b border-white/[0.06] bg-[#0A0A0A] py-7 sm:py-9"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
            <span className="shrink-0 text-[13px] font-medium text-[#A3A3A0] whitespace-nowrap">
              Built with tools like
            </span>

            {/* Laptop static row */}
            <div className="hidden lg:flex flex-1 items-center justify-between gap-4">
              {TOOL_STRIP.map((tool) => (
                <div
                  key={tool.id}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D4D4D1] transition-colors duration-200 hover:text-white whitespace-nowrap"
                >
                  <ToolIcon id={tool.id} className="h-4 w-4 text-[#FF6A2B]" />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>

            {/* Mobile & Tablet auto-scrolling marquee */}
            <div className="marquee-container relative overflow-hidden lg:hidden">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0A0A0A] to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0A0A0A] to-transparent"
                aria-hidden="true"
              />
              <div className="marquee-track items-center gap-8 pr-8">
                {[...TOOL_STRIP, ...TOOL_STRIP].map((tool, index) => (
                  <div
                    key={`${tool.id}-${index}`}
                    aria-hidden={index >= TOOL_STRIP.length}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#D4D4D1] whitespace-nowrap"
                  >
                    <ToolIcon id={tool.id} className="h-4 w-4 text-[#FF6A2B]" />
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION — "Behind the Builds" */}
        <section
          id="about"
          className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <p className="text-[14px] font-semibold text-[#FF6A2B]">Behind the Builds</p>
              <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white [text-wrap:balance]">
                Building AI That Makes Work Simpler
              </h2>

              {/* Education Card */}
              <div className="portfolio-card mt-8 rounded-[22px] p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6A2B]/12 text-[#FF6A2B]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-medium text-[#FF6A2B]">Education</div>
                    <h3 className="mt-0.5 text-[16px] font-bold text-white">{EDUCATION.degree}</h3>
                    <p className="mt-1 text-[14px] text-[#D4D4D1]">{EDUCATION.institution}</p>
                    <p className="mt-1 font-mono text-[12px] text-[#A3A3A0] tabular-nums">
                      {EDUCATION.period}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Prose & Highlights */}
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[17px] sm:text-[19px] font-medium leading-[1.55] text-white">
                I specialize in building LLM-powered agents and Retrieval-Augmented Generation
                (RAG) systems.
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#A3A3A0]">
                I design AI workflows from the ground up: prompt engineering, vector search, tool
                calling, and backend API integration. I build with frameworks like LangChain and
                Google ADK, and I can also implement agents and RAG pipelines without frameworks,
                which gives me a clear understanding of how these systems work under the hood.
              </p>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <h3 className="text-[14px] font-semibold text-white">What I do</h3>
                <ul className="mt-4 space-y-3.5">
                  {ABOUT_HIGHLIGHTS.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 text-[15px] sm:text-[16px] leading-relaxed text-[#D4D4D1]"
                    >
                      <span className="mt-1 font-mono text-[12px] font-medium text-[#FF6A2B] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-[16px] leading-[1.7] text-[#A3A3A0]">
                As a Computer Science graduate, I bring a strong foundation in algorithms, software
                engineering, and problem-solving to every system I build.
              </p>

              <div className="mt-8">
                <ActionPill href="#contact" variant="accent" size="md">
                  Get in touch
                </ActionPill>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS SECTION — 4 Dark Cards with Orange-Outlined Chips */}
        <section
          id="skills"
          className="reveal-section mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[14px] font-semibold text-[#FF6A2B]">Technical Stack</p>
              <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.03em] text-white">
                Skills &amp; Capabilities
              </h2>
            </div>
            <p className="max-w-md text-[15px] text-[#A3A3A0]">
              Core tools spanning LLM orchestration, semantic retrieval, backend systems, and web
              interfaces.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className="portfolio-card flex flex-col justify-between rounded-[22px] p-6"
              >
                <div>
                  <span className="font-mono text-[12px] font-medium text-[#FF6A2B] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-white">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#A3A3A0]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#FF6A2B]/35 bg-[#FF6A2B]/[0.06] px-3 py-1.5 text-[12.5px] font-medium text-[#F5F5F4] transition-colors duration-200 hover:border-[#FF6A2B] hover:bg-[#FF6A2B]/14"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. EXPERIENCE SECTION — Vertical Timeline with Orange Dots */}
        <section
          id="experience"
          className="reveal-section mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[14px] font-semibold text-[#FF6A2B]">Career Timeline</p>
              <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                Experience
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A3A3A0]">
                Shipping production AI workflows, backend APIs, and cloud infrastructure from concept
                through deployment.
              </p>
            </div>

            <div className="relative lg:col-span-8">
              {/* Vertical Hairline Axis */}
              <div
                className="pointer-events-none absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[#FF6A2B]/70 via-[#2A2A2A] to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-6">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.company}-${item.period}`} className="relative pl-8 sm:pl-10">
                    {/* Orange Timeline Node */}
                    <span
                      className="absolute top-6 left-[2px] h-[11px] w-[11px] rounded-full bg-[#FF6A2B] ring-4 ring-[#FF6A2B]/20"
                      aria-hidden="true"
                    />

                    <article className="portfolio-card rounded-[22px] p-5 sm:p-7">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] text-white">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-[14px] font-medium text-[#D4D4D1]">
                            {item.company}
                            <span className="mx-2 text-[#525252]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#A3A3A0]">{item.location}</span>
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[12.5px] font-medium text-[#FF6A2B] tabular-nums">
                          {item.period}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#A3A3A0]">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span
                              className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#FF6A2B]/70"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. PROJECTS SECTION — 4 Featured Projects */}
        <section
          id="projects"
          className="reveal-section mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[14px] font-semibold text-[#FF6A2B]">Selected Work</p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-md text-[15px] text-[#A3A3A0]">
              Hands-on implementations across RAG pipelines, autonomous agents, persistent memory,
              and document Q&amp;A.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="portfolio-card group flex flex-col overflow-hidden rounded-[24px]"
              >
                {/* Interactive Project Preview (opens detail modal + repo card) */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#0E0E0E] text-left cursor-pointer"
                >
                  <ProjectVisual project={project} />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5 text-[#FF6A2B]" />
                    <span>Details</span>
                  </span>
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[12px] text-[#A3A3A0] tabular-nums">
                        <span className="text-[#FF6A2B]">{project.index}</span>
                        <span aria-hidden="true" className="text-[#525252]">
                          ·
                        </span>
                        <span>{project.dateLabel}</span>
                      </div>
                      <h3 className="mt-1.5 text-[19px] sm:text-[21px] font-bold leading-snug tracking-[-0.02em] text-white">
                        {project.title}
                      </h3>
                    </div>

                    {/* Visible Orange Circular Arrow Link Icon */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF6A2B] text-white transition-transform duration-200 hover:scale-105 hover:bg-[#E8501A]"
                    >
                      <ArrowUpRight className="h-4.5 w-4.5" />
                    </a>
                  </div>

                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#A3A3A0]">
                    {project.description}
                  </p>

                  {/* Clean unboxed typographic metadata tags */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#D4D4D1]">
                    {project.tags.map((tag, i) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {i > 0 && (
                          <span className="text-[#525252]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Two pill buttons side by side */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    <ActionPill
                      href={project.githubUrl}
                      target="_blank"
                      variant="primary"
                      size="sm"
                      icon="custom"
                      customIcon={<GitHubIcon className="h-3.5 w-3.5" />}
                      className="flex-1 min-[420px]:flex-none justify-between"
                    >
                      GitHub
                    </ActionPill>
                    <ActionPill
                      href={project.demoUrl}
                      target="_blank"
                      variant="accent"
                      size="sm"
                      icon="up-right"
                      className="flex-1 min-[420px]:flex-none justify-between"
                    >
                      Live Demo
                    </ActionPill>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Centered GitHub CTA */}
          <div className="mt-12 flex justify-center">
            <ActionPill href={PROFILE.githubRepos} target="_blank" variant="accent" size="lg">
              Many more projects on GitHub
            </ActionPill>
          </div>
        </section>

        {/* 6. CERTIFICATIONS SECTION */}
        <section
          id="certifications"
          className="reveal-section mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[14px] font-semibold text-[#FF6A2B]">Credentials</p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                Certifications
              </h2>
            </div>
            <p className="max-w-md text-[15px] text-[#A3A3A0]">
              Verified credentials across AI/ML, generative AI productivity, prompt engineering, and
              cloud platforms.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="portfolio-card flex flex-col justify-between rounded-[22px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-semibold text-[#FF6A2B]">{cert.issuer}</span>
                    <Award className="h-4 w-4 shrink-0 text-[#FF6A2B]/80" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold leading-snug tracking-[-0.015em] text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-[#A3A3A0]">{cert.meta}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-[13px] font-semibold text-white transition-all duration-200 hover:border-[#FF6A2B] hover:bg-[#FF6A2B] hover:text-white whitespace-nowrap"
                  >
                    <span>{cert.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {cert.isIsro && (
                    <button
                      type="button"
                      onClick={() => setIsroModalOpen(true)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#FF6A2B]/35 px-3.5 text-[13px] font-medium text-[#FF9261] transition-colors hover:bg-[#FF6A2B]/12 hover:text-white cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  )}
                </div>
              </article>
            ))}

            {/* Symmetrical closing card completing the 3x3 grid */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[22px] border border-[#FF6A2B]/30 bg-gradient-to-br from-[#FF6A2B]/14 via-[#171210] to-[#141414] p-6 sm:col-span-2 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6A2B]/60 hover:shadow-[0_20px_50px_-24px_rgba(255,106,43,0.32)]"
            >
              <div>
                <p className="text-[13px] font-semibold text-[#FF6A2B]">Full Credential History</p>
                <h3 className="mt-2 text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold tracking-[-0.025em] text-white">
                  Many more on LinkedIn — check them out
                </h3>
                <p className="mt-2 max-w-lg text-[15px] text-[#A3A3A0]">
                  Browse additional courses, badges, and technical certifications directly on my
                  LinkedIn profile.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-white group-hover:text-[#FF6A2B] transition-colors">
                  <span>Visit LinkedIn profile</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6A2B] text-white">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* 7. CONTACT SECTION — Orange Gradient Rounded Panel */}
        <section
          id="contact"
          className="reveal-section px-2.5 pt-8 pb-12 sm:px-4 sm:pt-12 sm:pb-16 lg:px-5"
        >
          <div className="contact-flame-panel relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] lg:rounded-[36px] px-6 py-14 text-center sm:px-10 sm:py-20 lg:px-16 lg:py-24 shadow-[0_30px_80px_-40px_rgba(232,80,26,0.45)]">
            <div className="fluted-glass-subtle absolute inset-0" aria-hidden="true" />
            <div className="panel-vignette absolute inset-0" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-[14px] font-semibold text-white/85">Get in Touch</p>
              <h2 className="mt-3 text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white [text-wrap:balance]">
                Let&apos;s build something together.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">
                Open to AI Engineering roles, freelance agent &amp; RAG systems, and technical
                collaborations.
              </p>

              {/* Contact Buttons — Row on laptop, stacked full-width on phone */}
              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionPill
                  href={`mailto:${PROFILE.email}`}
                  variant="primary"
                  size="lg"
                  icon="custom"
                  customIcon={<Mail className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  Email Me
                </ActionPill>
                <ActionPill
                  href={PROFILE.github}
                  target="_blank"
                  variant="glass"
                  size="lg"
                  icon="custom"
                  customIcon={<GitHubIcon className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  GitHub
                </ActionPill>
                <ActionPill
                  href={PROFILE.linkedin}
                  target="_blank"
                  variant="glass"
                  size="lg"
                  icon="custom"
                  customIcon={<LinkedInIcon className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  LinkedIn
                </ActionPill>
                <ActionPill
                  onClick={() => setResumeOpen(true)}
                  variant="accent"
                  size="lg"
                  icon="custom"
                  customIcon={<Download className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  Download Resume
                </ActionPill>
              </div>

              {/* Copyable email link */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-white" />
                    <span>Email copied: {PROFILE.email}</span>
                  </>
                ) : (
                  <span>{PROFILE.email}</span>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#0A0A0A]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="text-[14px] text-[#A3A3A0]">
            © 2026 {PROFILE.name}. Licensed under the MIT License.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A3A3A0] transition-colors hover:border-[#FF6A2B] hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A3A3A0] transition-colors hover:border-[#FF6A2B] hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A3A3A0] transition-colors hover:border-[#FF6A2B] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal open={isroModalOpen} onClose={() => setIsroModalOpen(false)} />
    </div>
  );
}
