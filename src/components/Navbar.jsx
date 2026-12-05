import { Calculator, ExternalLink, ShieldCheck } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6"
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-brand-900 sm:text-lg">
              Credit Samadhaan
            </span>
            <span className="block text-[11px] font-medium text-neutral-500">
              EMI &amp; Credit Health Tool
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold text-accent-800 ring-1 ring-accent-200 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
            Instant &amp; Free · No Sign-up
          </span>
          <a
            href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold text-brand-700 ring-1 ring-brand-300 transition hover:bg-brand-50 sm:text-sm"
          >
            CIBIL Score Guide
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
