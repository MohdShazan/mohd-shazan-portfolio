import { useEffect } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ActionPill } from './ActionPill';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
}

export function CertificateModal({ open, onClose }: CertificateModalProps) {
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
      aria-label="IIRS ISRO Certificate"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-[#262626] bg-[#141414] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[#FF6A2B]">
              IIRS — Indian Space Research Organisation (ISRO)
            </div>
            <h3 className="mt-0.5 text-[18px] sm:text-[20px] font-bold tracking-tight text-white">
              AI/ML for Geodata Analytics
            </h3>
            <p className="mt-1 font-mono text-[12px] text-[#A3A3A0] tabular-nums">
              03 Aug 2026 – 14 Aug 2026 · Enrolment 2026234229278 · UID wNC21rE7Oy
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#A3A3A0] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="h-[58svh] min-h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E0E]">
            <object
              data={`${PROFILE.isroCertPdf}#view=FitH`}
              type="application/pdf"
              className="h-full w-full"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <FileText className="h-10 w-10 text-[#FF6A2B]" />
                <p className="max-w-md text-[14px] text-[#D4D4D1]">
                  Inline PDF preview is not available in this browser view. Open the certificate
                  PDF directly or verify it on the official IIRS–ISRO portal.
                </p>
              </div>
            </object>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={PROFILE.isroVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#D4D4D1] transition-colors hover:text-[#FF6A2B]"
            >
              <span>Verify on IIRS–ISRO portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <ActionPill
              href={PROFILE.isroCertPdf}
              target="_blank"
              variant="primary"
              size="sm"
              icon="up-right"
            >
              Open Full PDF
            </ActionPill>
          </div>
        </div>
      </div>
    </div>
  );
}
