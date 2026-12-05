import { useId, useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, Wallet } from 'lucide-react';
import { evaluateAffordability, formatINR, formatIndianNumber } from '../utils/emi';
import { FormattedNumberInput } from './FormattedNumberInput';

export function AffordabilityCheck({ monthlyEmi }) {
  const incomeId = useId();
  const existingId = useId();
  const [monthlyIncome, setMonthlyIncome] = useState(80_000);
  const [existingEmis, setExistingEmis] = useState(0);

  const check = evaluateAffordability({
    monthlyEmi,
    monthlyIncome,
    existingEmis,
  });

  const barPct = Math.min(100, Math.max(0, check.foirPct));

  const statusStyles = {
    comfortable: {
      box: 'bg-accent-50 ring-accent-200 text-accent-950',
      badge: 'bg-accent-600 text-white',
      bar: 'bg-accent-500',
      icon: CheckCircle2,
      iconColor: 'text-accent-600',
    },
    moderate: {
      box: 'bg-amber-50 ring-amber-200 text-amber-950',
      badge: 'bg-amber-600 text-white',
      bar: 'bg-amber-500',
      icon: AlertTriangle,
      iconColor: 'text-amber-600',
    },
    stretched: {
      box: 'bg-red-50 ring-red-200 text-red-950',
      badge: 'bg-red-600 text-white',
      bar: 'bg-red-500',
      icon: ShieldAlert,
      iconColor: 'text-red-600',
    },
    empty: {
      box: 'bg-neutral-50 ring-neutral-200 text-neutral-700',
      badge: 'bg-neutral-500 text-white',
      bar: 'bg-neutral-400',
      icon: Wallet,
      iconColor: 'text-neutral-500',
    },
  };

  const active = statusStyles[check.status];
  const StatusIcon = active.icon;

  return (
    <section
      aria-labelledby="affordability-heading"
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-accent-600">
            <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
            CIBIL &amp; Cash-Flow Readiness
          </p>
          <h2 id="affordability-heading" className="mt-1 font-display text-xl font-bold text-brand-900">
            Can you pay this EMI on time, every month?
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Even one late EMI creates a Days Past Due (DPD) mark on your CIBIL report. Check how
            this EMI fits alongside your income and existing EMIs.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={incomeId} className="block text-xs font-semibold text-neutral-700">
            Monthly Take-Home Income (₹)
          </label>
          <div className="mt-1.5 flex items-center rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 focus-within:border-brand-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100">
            <span className="mr-1.5 font-display text-sm font-semibold text-neutral-500">₹</span>
            <FormattedNumberInput
              id={incomeId}
              value={monthlyIncome}
              min={0}
              max={100_000_000}
              onChange={setMonthlyIncome}
              formatDisplay={formatIndianNumber}
              ariaLabel="Monthly Take-Home Income"
              className="w-full bg-transparent font-display text-base font-semibold text-brand-900 tabular-nums outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor={existingId} className="block text-xs font-semibold text-neutral-700">
            Existing Monthly EMIs (₹)
          </label>
          <div className="mt-1.5 flex items-center rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 focus-within:border-brand-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100">
            <span className="mr-1.5 font-display text-sm font-semibold text-neutral-500">₹</span>
            <FormattedNumberInput
              id={existingId}
              value={existingEmis}
              min={0}
              max={100_000_000}
              onChange={setExistingEmis}
              formatDisplay={formatIndianNumber}
              ariaLabel="Existing Monthly EMIs"
              className="w-full bg-transparent font-display text-base font-semibold text-brand-900 tabular-nums outline-none"
            />
          </div>
        </div>
      </div>

      {check.status !== 'empty' ? (
        <div className={`mt-5 rounded-2xl p-4 ring-1 sm:p-5 ${active.box}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <StatusIcon className={`h-5 w-5 shrink-0 ${active.iconColor}`} aria-hidden="true" />
              <p className="font-display text-sm font-bold sm:text-base">{check.title}</p>
            </div>
            <span
              className={`rounded-full px-3 py-0.5 font-display text-xs font-semibold tabular-nums ${active.badge}`}
            >
              {check.foirPct.toFixed(1)}% of income
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/80 ring-1 ring-black/5">
            <div
              className={`h-full rounded-full transition-all duration-300 ${active.bar}`}
              style={{ width: `${barPct}%` }}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tabular-nums">
            <span>
              Total EMIs: <strong>{formatINR(check.totalMonthlyObligation)}/mo</strong>
            </span>
            <span>
              Left for expenses &amp; savings:{' '}
              <strong>{formatINR(check.remainingIncome)}/mo</strong>
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed opacity-90 sm:text-sm">{check.summary}</p>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-600 ring-1 ring-neutral-200">
          Enter your monthly take-home income above to see your EMI-to-income ratio (FOIR).
        </div>
      )}
    </section>
  );
}
