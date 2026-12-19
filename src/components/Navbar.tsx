import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { ActionPill } from './ActionPill';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface NavLinksProps {
  activeSection: string;
  scrolled: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function HeroTopBar({
  activeSection,
  setMobileOpen,
}: Pick<NavLinksProps, 'activeSection' | 'setMobileOpen'>) {
  return (
    <div className="relative z-20 flex items-center justify-between gap-8">
      <a
        href="#home"
        className="text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
      >
        {PROFILE.name}
      </a>

      <nav
        aria-label="Primary navigation"
        className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative whitespace-nowrap shrink-0 transition-colors duration-200 py-1 ${
                isActive ? 'text-white' : 'text-white/75 hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-white transition-transform duration-200 origin-left ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden lg:block">
          <ActionPill href="#contact" variant="primary" size="sm">
            Get in touch
          </ActionPill>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-black/45 lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export function StickyNavbar({
  activeSection,
  scrolled,
  mobileOpen,
  setMobileOpen,
}: NavLinksProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, setMobileOpen]);

  return (
    <>
      <header
        aria-label="Sticky navigation"
        className={`fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#0A0A0A]/82 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="text-[16px] font-bold tracking-[-0.02em] text-white whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Section navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 ${
                    isActive ? 'text-[#FF6A2B]' : 'text-[#A3A3A0] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <ActionPill href="#contact" variant="primary" size="sm">
                Get in touch
              </ActionPill>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet full-screen overlay menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0A] px-6 py-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="text-[18px] font-bold tracking-[-0.02em] text-white"
          >
            {PROFILE.name}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-5 py-8">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-baseline gap-4 border-b border-white/[0.07] pb-4 text-[clamp(2rem,8vw,2.75rem)] font-bold tracking-[-0.03em] transition-colors ${
                  isActive ? 'text-[#FF6A2B]' : 'text-white hover:text-[#FF6A2B]'
                }`}
              >
                <span className="font-mono text-sm font-medium text-[#FF6A2B] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="space-y-5">
          <ActionPill
            href="#contact"
            variant="accent"
            size="lg"
            onClick={() => setMobileOpen(false)}
            className="w-full"
          >
            Get in touch
          </ActionPill>
          <div className="flex items-center justify-center gap-4 pt-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#D4D4D1] hover:border-[#FF6A2B] hover:text-white transition-colors"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#D4D4D1] hover:border-[#FF6A2B] hover:text-white transition-colors"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
