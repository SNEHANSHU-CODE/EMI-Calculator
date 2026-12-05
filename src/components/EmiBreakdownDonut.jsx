import { formatINR } from '../utils/emi';

/**
 * Lightweight accessible SVG donut chart illustrating Principal vs Interest split.
 */
export function EmiBreakdownDonut({ principal, totalInterest, principalSharePct, interestSharePct }) {
  const size = 152;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const safePrincipalPct = Math.min(100, Math.max(0, principalSharePct));
  const safeInterestPct = Math.min(100, Math.max(0, interestSharePct));

  const principalArc = (safePrincipalPct / 100) * circumference;
  const interestArc = (safeInterestPct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex shrink-0 items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`Principal ${safePrincipalPct.toFixed(1)}% and total interest ${safeInterestPct.toFixed(1)}%`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#eef4fb"
            strokeWidth={strokeWidth}
          />
          {safePrincipalPct > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#2457a3"
              strokeWidth={strokeWidth}
              strokeDasharray={`${principalArc} ${circumference}`}
              strokeDashoffset={0}
              strokeLinecap="butt"
              className="transition-all duration-300 ease-out"
            />
          )}
          {safeInterestPct > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#25a163"
              strokeWidth={strokeWidth}
              strokeDasharray={`${interestArc} ${circumference}`}
              strokeDashoffset={-principalArc}
              strokeLinecap="butt"
              className="transition-all duration-300 ease-out"
            />
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Interest share
          </span>
          <span className="font-display text-xl font-bold text-brand-900 tabular-nums">
            {safeInterestPct.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="w-full space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-brand-50/70 px-3.5 py-2.5 ring-1 ring-brand-100">
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-neutral-700">Principal Amount</p>
              <p className="text-[11px] text-neutral-500 tabular-nums">
                {safePrincipalPct.toFixed(1)}% of total outflow
              </p>
            </div>
          </div>
          <p className="font-display text-sm font-bold text-brand-900 tabular-nums">
            {formatINR(principal)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-accent-50/70 px-3.5 py-2.5 ring-1 ring-accent-100">
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-neutral-700">Total Interest</p>
              <p className="text-[11px] text-neutral-500 tabular-nums">
                {safeInterestPct.toFixed(1)}% of total outflow
              </p>
            </div>
          </div>
          <p className="font-display text-sm font-bold text-accent-800 tabular-nums">
            {formatINR(totalInterest)}
          </p>
        </div>
      </div>
    </div>
  );
}
