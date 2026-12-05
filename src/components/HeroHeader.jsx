import { ChevronRight } from 'lucide-react';

export function HeroHeader() {
  return (
    <header
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-accent-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-brand-200">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a
                href="https://creditsamadhaan.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-brand-300" />
            </li>
            <li>
              <a
                href="https://creditsamadhaan.com/calculator/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Calculators
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-brand-300" />
            </li>
            <li aria-current="page" className="font-medium text-white">
              Loan EMI Calculator
            </li>
          </ol>
        </nav>

        <p className="font-display text-xs font-semibold uppercase tracking-wider text-accent-300 sm:text-sm">
          Plan before you borrow
        </p>
        <h1 className="mt-1.5 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.65rem]">
          Simple Loan EMI Calculator
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
          Enter your loan amount, annual interest rate, and tenure to see your exact monthly EMI,
          total interest cost, and whether the payment fits comfortably without risking a missed EMI
          on your CIBIL report.
        </p>
      </div>
    </header>
  );
}
