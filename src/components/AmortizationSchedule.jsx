import { useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { formatINR } from '../utils/emi';

export function AmortizationSchedule({ monthlySchedule, yearlySchedule, principal, annualRate, tenureMonths }) {
  const [view, setView] = useState('yearly');
  const [showAllRows, setShowAllRows] = useState(false);

  if (!monthlySchedule || monthlySchedule.length === 0) {
    return null;
  }

  const rows = view === 'yearly' ? yearlySchedule : monthlySchedule;
  const maxInitialRows = view === 'yearly' ? 10 : 12;
  const visibleRows = showAllRows ? rows : rows.slice(0, maxInitialRows);
  const hasMore = rows.length > maxInitialRows;

  function handleDownloadCsv() {
    const headers = [
      'Month',
      'Year',
      'Opening Balance (INR)',
      'EMI (INR)',
      'Principal Paid (INR)',
      'Interest Paid (INR)',
      'Closing Balance (INR)',
    ];

    const lines = monthlySchedule.map((row) =>
      [
        row.month,
        row.year,
        row.openingBalance.toFixed(2),
        row.emi.toFixed(2),
        row.principalPaid.toFixed(2),
        row.interestPaid.toFixed(2),
        row.closingBalance.toFixed(2),
      ].join(','),
    );

    const csvContent = [headers.join(','), ...lines].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `emi-schedule-${Math.round(principal)}-${annualRate}pct-${tenureMonths}m.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section
      aria-labelledby="schedule-heading"
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-brand-600">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Amortization breakdown
          </p>
          <h2 id="schedule-heading" className="mt-1 font-display text-xl font-bold text-brand-900">
            Repayment schedule
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Notice how interest makes up a larger share early on, while principal payoff speeds up
            over time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Schedule grouping"
            className="inline-flex rounded-full bg-neutral-100 p-1 ring-1 ring-neutral-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'yearly'}
              onClick={() => {
                setView('yearly');
                setShowAllRows(false);
              }}
              className={`rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition ${
                view === 'yearly'
                  ? 'bg-brand-700 text-white shadow-2xs'
                  : 'text-neutral-600 hover:text-brand-900'
              }`}
            >
              Yearly ({yearlySchedule.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'monthly'}
              onClick={() => {
                setView('monthly');
                setShowAllRows(false);
              }}
              className={`rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition ${
                view === 'monthly'
                  ? 'bg-brand-700 text-white shadow-2xs'
                  : 'text-neutral-600 hover:text-brand-900'
              }`}
            >
              Monthly ({monthlySchedule.length})
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-display text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-neutral-200">
        <table className="min-w-full divide-y divide-neutral-200 text-sm">
          <thead className="bg-brand-50/80">
            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-brand-900">
              <th scope="col" className="px-4 py-3">
                {view === 'yearly' ? 'Year' : 'Month'}
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Principal
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Interest
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Total Paid
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Balance Left
              </th>
              <th scope="col" className="hidden px-4 py-3 sm:table-cell">
                Split
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 bg-white tabular-nums">
            {visibleRows.map((row) => {
              const totalPaid = view === 'yearly' ? row.totalPaid : row.emi;
              const principalPct = totalPaid > 0 ? (row.principalPaid / totalPaid) * 100 : 100;

              return (
                <tr
                  key={view === 'yearly' ? `y-${row.year}` : `m-${row.month}`}
                  className="transition hover:bg-brand-50/40"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-display font-semibold text-brand-900">
                    {view === 'yearly' ? (
                      <>
                        Year {row.year}
                        {row.monthsCount < 12 && (
                          <span className="ml-1.5 text-xs font-normal text-neutral-500">
                            ({row.monthsCount}m)
                          </span>
                        )}
                      </>
                    ) : (
                      `Month ${row.month}`
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-brand-700">
                    {formatINR(row.principalPaid)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-accent-700">
                    {formatINR(row.interestPaid)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-neutral-800">
                    {formatINR(totalPaid)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right text-neutral-600">
                    {formatINR(row.closingBalance)}
                  </td>
                  <td className="hidden w-32 px-4 py-3 sm:table-cell">
                    <div
                      className="flex h-2 w-full overflow-hidden rounded-full bg-accent-500/30"
                      title={`Principal ${principalPct.toFixed(0)}% / Interest ${(100 - principalPct).toFixed(0)}%`}
                    >
                      <div
                        className="h-full bg-brand-600"
                        style={{ width: `${Math.min(100, Math.max(0, principalPct))}%` }}
                      />
                      <div
                        className="h-full bg-accent-500"
                        style={{ width: `${Math.min(100, Math.max(0, 100 - principalPct))}%` }}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {hasMore && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllRows((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-5 py-2 font-display text-xs font-semibold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100"
          >
            {showAllRows ? (
              <>
                Show fewer rows
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Show all {rows.length} {view === 'yearly' ? 'years' : 'months'}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
