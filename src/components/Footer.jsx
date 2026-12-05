import { ExternalLink, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-base font-bold text-white">
            Loan EMI Calculator — Credit Samadhaan Sample Task
          </p>
          <p className="mt-2 text-xs leading-relaxed text-brand-200">
            Built with React, Tailwind CSS, and Lucide icons. Estimates follow standard reducing
            balance math; actual lender EMIs may vary slightly due to rounding, processing fees, or
            floating rate resets. This tool provides educational estimates, not financial or legal
            advice.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5 text-xs md:items-end">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-brand-100 ring-1 ring-white/15">
            <ShieldCheck className="h-3.5 w-3.5 text-accent-300" aria-hidden="true" />
            All calculations run locally in your browser
          </span>
          <a
            href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-accent-300 transition hover:text-accent-200"
          >
            Credit Samadhaan CIBIL Guide
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
