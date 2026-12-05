import { useState } from 'react';
import { Check, Copy, Info, Share2 } from 'lucide-react';
import { formatINR, formatTenureLabel } from '../utils/emi';
import { EmiBreakdownDonut } from './EmiBreakdownDonut';

export function EmiSummaryCard({ result }) {
  const [copiedType, setCopiedType] = useState(null);

  const {
    principal,
    annualRate,
    tenureMonths,
    monthlyEmi,
    totalInterest,
    totalPayable,
    principalSharePct,
    interestSharePct,
  } = result;

  async function handleCopySummary() {
    const text = [
      `Loan EMI Estimate`,
      `Loan Amount: ${formatINR(principal)}`,
      `Interest Rate: ${annualRate}% p.a.`,
      `Tenure: ${formatTenureLabel(tenureMonths)} (${tenureMonths} months)`,
      `Monthly EMI: ${formatINR(monthlyEmi)}`,
      `Total Interest: ${formatINR(totalInterest)}`,
      `Total Repayment: ${formatINR(totalPayable)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedType('summary');
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  async function handleShareLink() {
    const url = new URL(window.location.href);
    url.searchParams.set('amount', String(Math.round(principal)));
    url.searchParams.set('rate', String(annualRate));
    url.searchParams.set('months', String(tenureMonths));
    window.history.replaceState({}, '', url.toString());

    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedType('link');
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Fallback: URL is already updated in address bar
      setCopiedType('link');
      setTimeout(() => setCopiedType(null), 2000);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-5">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-brand-600">
            Estimated Monthly EMI
          </p>
          <p
            aria-live="polite"
            className="mt-1 font-display text-4xl font-bold tracking-tight text-brand-900 tabular-nums sm:text-[2.75rem]"
          >
            {formatINR(monthlyEmi)}
            <span className="ml-1.5 text-base font-medium text-neutral-500">/ month</span>
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            For {formatTenureLabel(tenureMonths)} ({tenureMonths} monthly instalments) at{' '}
            {annualRate}% p.a.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:bg-brand-50 hover:text-brand-700"
          >
            {copiedType === 'summary' ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100"
          >
            {copiedType === 'link' ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                Link copied
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                Share
              </>
            )}
          </button>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-neutral-50 p-3 ring-1 ring-neutral-200/80 sm:p-3.5">
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Loan amount
          </dt>
          <dd className="mt-1 font-display text-sm font-bold text-brand-900 tabular-nums sm:text-base">
            {formatINR(principal)}
          </dd>
        </div>

        <div className="rounded-2xl bg-neutral-50 p-3 ring-1 ring-neutral-200/80 sm:p-3.5">
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Total interest
          </dt>
          <dd className="mt-1 font-display text-sm font-bold text-accent-700 tabular-nums sm:text-base">
            {formatINR(totalInterest)}
          </dd>
        </div>

        <div className="rounded-2xl bg-brand-900 p-3 text-white sm:p-3.5">
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-200">
            Total payable
          </dt>
          <dd className="mt-1 font-display text-sm font-bold tabular-nums sm:text-base">
            {formatINR(totalPayable)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-neutral-100 pt-5">
        <EmiBreakdownDonut
          principal={principal}
          totalInterest={totalInterest}
          principalSharePct={principalSharePct}
          interestSharePct={interestSharePct}
        />
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brand-50 p-3.5 text-xs leading-relaxed text-brand-950 ring-1 ring-brand-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <p>
          <strong>CIBIL tip:</strong> Payment history is the biggest factor in your credit score.
          Before signing, confirm this {formatINR(monthlyEmi)} EMI leaves room for monthly expenses
          and set up auto-debit so you never miss a due date.
        </p>
      </div>
    </div>
  );
}
