import { AlertCircle, BookOpen, Check, ExternalLink, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How is monthly EMI calculated?',
    a: 'Banks use the reducing-balance formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months. When the rate is 0%, EMI is simply P ÷ n.',
  },
  {
    q: 'Why does a longer tenure reduce my EMI but cost more overall?',
    a: 'Spreading a loan over more months lowers each monthly instalment, which can protect your cash flow. However, you pay interest on the outstanding principal for more months, increasing total interest.',
  },
  {
    q: 'How does paying EMIs affect my CIBIL score?',
    a: 'Payment history is the largest factor in your CIBIL score. Every on-time EMI adds clean history, while a missed or delayed payment shows up as Days Past Due (DPD) and pulls the score down. Under RBI rules, lenders report account updates to bureaus at least every 15 days.',
  },
  {
    q: 'Does checking my EMI or CIBIL score hurt my score?',
    a: 'No. Using an EMI calculator or checking your own credit report is a soft check and has zero impact on your CIBIL score. Only formal loan or credit card applications add a hard enquiry.',
  },
];

export function CibilEmiGuideSection() {
  return (
    <section aria-labelledby="cibil-guide-heading" className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl bg-accent-50 p-6 ring-1 ring-accent-100">
          <h2 id="cibil-guide-heading" className="font-display text-lg font-bold text-accent-800">
            Smart EMI habits that help your CIBIL score
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-sm text-neutral-800">
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>Set up auto-debit (NACH) and keep a buffer so every EMI clears on time</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>Choose an EMI you can comfortably afford even in a tight expense month</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>
                Check all 4 bureau reports (CIBIL, Experian, Equifax, CRIF) for errors before
                applying
              </span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>Keep a balanced mix of secured and unsecured credit over time</span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-amber-50 p-6 ring-1 ring-amber-200">
          <h2 className="font-display text-lg font-bold text-amber-900">
            Common EMI mistakes to avoid
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-sm text-neutral-800">
            <li className="flex gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>Stretching EMIs past 50% of take-home income with no emergency buffer</span>
            </li>
            <li className="flex gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>Applying to several lenders at once — multiple hard enquiries look risky</span>
            </li>
            <li className="flex gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>Ignoring small leftover dues when closing a loan — even tiny dues trigger DPD</span>
            </li>
            <li className="flex gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                Trusting anyone who promises a guaranteed CIBIL score or instant fix for a fee
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-accent-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Further reading
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
              Want better loan interest rates before you borrow?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              Lenders set loan rates and approvals based on your credit report. The readiness notes
              on this page draw on Credit Samadhaan&apos;s guide covering on-time EMIs, checking
              all 4 bureau reports for errors, and realistic score improvement timelines.
            </p>
          </div>
          <a
            href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent-500 px-6 py-3 font-display text-sm font-semibold text-white shadow-sm transition hover:bg-accent-400"
          >
            Read the CIBIL Guide
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-brand-900">
          <HelpCircle className="h-5 w-5 text-brand-600" aria-hidden="true" />
          EMI &amp; CIBIL FAQs
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-neutral-50/70 ring-1 ring-neutral-200 open:bg-white open:shadow-2xs open:ring-brand-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-sm font-semibold text-brand-900 sm:text-base [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-neutral-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
