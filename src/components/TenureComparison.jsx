import { ArrowRightLeft, TrendingDown, TrendingUp } from 'lucide-react';
import { buildTenureComparison, formatINR } from '../utils/emi';

export function TenureComparison({ principal, annualRate, tenureMonths, onSelectTenure }) {
  const options = buildTenureComparison({ principal, annualRate, tenureMonths });

  if (options.length <= 1 || principal <= 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="tenure-compare-heading"
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-brand-600">
            <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Tenure trade-off
          </p>
          <h2 id="tenure-compare-heading" className="mt-1 font-display text-xl font-bold text-brand-900">
            Compare shorter vs. longer tenure
          </h2>
        </div>
        <p className="text-xs text-neutral-500">Click an option to apply that tenure</p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {options.map((opt) => {
          const isShorter = opt.tenureMonths < tenureMonths;
          const isLonger = opt.tenureMonths > tenureMonths;

          return (
            <button
              key={opt.tenureMonths}
              type="button"
              onClick={() => onSelectTenure(opt.tenureMonths)}
              className={`group flex flex-col rounded-2xl p-4 text-left transition ${
                opt.isCurrent
                  ? 'bg-brand-900 text-white ring-2 ring-brand-900'
                  : 'bg-neutral-50 text-neutral-800 ring-1 ring-neutral-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:ring-brand-300'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-display text-sm font-bold ${
                    opt.isCurrent ? 'text-white' : 'text-brand-900'
                  }`}
                >
                  {opt.label}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    opt.isCurrent
                      ? 'bg-accent-500 text-white'
                      : isShorter
                        ? 'bg-accent-50 text-accent-800 ring-1 ring-accent-200'
                        : 'bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                  }`}
                >
                  {opt.isCurrent ? 'Selected' : isShorter ? 'Save interest' : 'Lower EMI'}
                </span>
              </div>

              <p
                className={`mt-3 font-display text-2xl font-bold tabular-nums ${
                  opt.isCurrent ? 'text-white' : 'text-brand-900'
                }`}
              >
                {formatINR(opt.monthlyEmi)}
                <span
                  className={`ml-1 text-xs font-normal ${
                    opt.isCurrent ? 'text-brand-200' : 'text-neutral-500'
                  }`}
                >
                  /mo
                </span>
              </p>

              <p
                className={`mt-1 text-xs tabular-nums ${
                  opt.isCurrent ? 'text-brand-200' : 'text-neutral-600'
                }`}
              >
                Total interest: {formatINR(opt.totalInterest)}
              </p>

              {!opt.isCurrent && (
                <div className="mt-3 flex items-center gap-1.5 border-t border-neutral-200/80 pt-2.5 text-xs font-semibold tabular-nums">
                  {Math.round(opt.interestDiff) === 0 ? (
                    <span className="text-neutral-600">
                      0% rate · {formatINR(Math.abs(opt.emiDiff))}/mo{' '}
                      {opt.emiDiff < 0 ? 'less' : 'more'}
                    </span>
                  ) : isShorter ? (
                    <>
                      <TrendingDown className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                      <span className="text-accent-700">
                        Saves {formatINR(Math.abs(opt.interestDiff))} interest
                      </span>
                    </>
                  ) : isLonger ? (
                    <>
                      <TrendingUp className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      <span className="text-amber-800">
                        +{formatINR(opt.interestDiff)} interest · {formatINR(Math.abs(opt.emiDiff))}
                        /mo less
                      </span>
                    </>
                  ) : null}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
