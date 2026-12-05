import { useState } from 'react';
import { clamp } from '../utils/emi';

/**
 * Accessible numeric input that displays formatted values (e.g. Indian commas)
 * at rest, allows unrestricted numeric typing while focused, and commits/clamps on blur.
 */
export function FormattedNumberInput({
  id,
  value,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  onChange,
  formatDisplay,
  allowDecimal = false,
  ariaLabel,
  className = '',
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [draft, setDraft] = useState('');

  const displayedValue = isFocused
    ? draft
    : formatDisplay
      ? formatDisplay(value)
      : String(value);

  const validPattern = allowDecimal ? /^[\d,]*\.?\d*$/ : /^[\d,]*$/;

  function handleFocus() {
    setIsFocused(true);
    setDraft(String(value));
  }

  function handleChange(e) {
    const raw = e.target.value;
    if (!validPattern.test(raw)) return;

    setDraft(raw);
    const normalized = raw.replace(/,/g, '').trim();
    if (normalized === '' || normalized === '.') return;

    const parsed = Number(normalized);
    if (Number.isFinite(parsed) && parsed >= 0) {
      onChange(clamp(parsed, min, max));
    }
  }

  function handleBlur() {
    const normalized = draft.replace(/,/g, '').trim();
    const parsed = Number(normalized);
    const nextValue =
      normalized === '' || normalized === '.' || !Number.isFinite(parsed)
        ? min
        : clamp(parsed, min, max);

    if (nextValue !== value) {
      onChange(nextValue);
    }
    setIsFocused(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
  }

  return (
    <input
      id={id}
      type="text"
      inputMode={allowDecimal ? 'decimal' : 'numeric'}
      value={displayedValue}
      onFocus={handleFocus}
      onChange={handleChange}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      aria-label={ariaLabel}
      className={className}
    />
  );
}
