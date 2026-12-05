import { useId } from 'react';
import { clamp } from '../utils/emi';
import { FormattedNumberInput } from './FormattedNumberInput';

/**
 * Dual numeric + range-slider control synced around a single value.
 */
export function SliderInputCard({
  label,
  hint,
  icon: Icon,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
  formatDisplay,
  formatTick = (v) => String(v),
  allowDecimal = false,
  headerExtra,
  quickValues,
}) {
  const inputId = useId();
  const sliderId = useId();

  const clampedValue = clamp(value, min, max);
  const progressPct = max > min ? ((clampedValue - min) / (max - min)) * 100 : 0;

  return (
    <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/70 p-4 transition focus-within:border-brand-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={inputId} className="flex items-center gap-2.5">
          {Icon && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          <span>
            <span className="block font-display text-sm font-semibold text-brand-900 sm:text-base">
              {label}
            </span>
            {hint && <span className="block text-xs text-neutral-500">{hint}</span>}
          </span>
        </label>

        <div className="flex items-center gap-2">
          {headerExtra}
          <div className="flex items-center rounded-xl border border-neutral-300 bg-white px-3 py-1.5 shadow-2xs focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-100">
            {prefix && (
              <span className="mr-1 font-display text-sm font-semibold text-neutral-500">
                {prefix}
              </span>
            )}
            <FormattedNumberInput
              id={inputId}
              value={value}
              min={min}
              max={max}
              onChange={onChange}
              formatDisplay={formatDisplay}
              allowDecimal={allowDecimal}
              ariaLabel={label}
              className="w-24 bg-transparent text-right font-display text-base font-bold text-brand-900 tabular-nums outline-none sm:w-28"
            />
            {suffix && (
              <span className="ml-1.5 text-xs font-semibold text-neutral-500">{suffix}</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <input
          id={sliderId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={clampedValue}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={`${label} slider`}
          style={{
            background: `linear-gradient(to right, #2457a3 0%, #2457a3 ${progressPct}%, #d9e5f5 ${progressPct}%, #d9e5f5 100%)`,
          }}
          className="emi-slider"
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium text-neutral-500 tabular-nums">
          <span>{formatTick(min)}</span>
          <span>{formatTick(max)}</span>
        </div>
      </div>

      {quickValues && quickValues.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {quickValues.map((item) => {
            const isSelected = Math.abs(value - item.value) < 0.001;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onChange(item.value)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-2xs'
                    : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
