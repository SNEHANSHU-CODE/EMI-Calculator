import { useMemo, useState } from 'react';
import {
  Briefcase,
  Car,
  Clock,
  GraduationCap,
  Home,
  IndianRupee,
  Percent,
  RotateCcw,
} from 'lucide-react';
import { AffordabilityCheck } from './components/AffordabilityCheck';
import { AmortizationSchedule } from './components/AmortizationSchedule';
import { CibilEmiGuideSection } from './components/CibilEmiGuideSection';
import { EmiSummaryCard } from './components/EmiSummaryCard';
import { Footer } from './components/Footer';
import { HeroHeader } from './components/HeroHeader';
import { Navbar } from './components/Navbar';
import { SliderInputCard } from './components/SliderInputCard';
import { TenureComparison } from './components/TenureComparison';
import {
  LIMITS,
  LOAN_PRESETS,
  calculateEmi,
  clamp,
  formatCompactINR,
  formatIndianNumber,
} from './utils/emi';

const DEFAULT_STATE = {
  principal: 500_000,
  annualRate: 11.5,
  tenureMonths: 36,
};

const PRESET_ICONS = {
  home: Home,
  car: Car,
  personal: Briefcase,
  education: GraduationCap,
};

function getInitialValues() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  const params = new URLSearchParams(window.location.search);

  const amountParam = Number(params.get('amount'));
  const rateParam = Number(params.get('rate'));
  const monthsParam = Number(params.get('months'));

  return {
    principal:
      Number.isFinite(amountParam) && amountParam > 0
        ? clamp(amountParam, LIMITS.principal.min, LIMITS.principal.max)
        : DEFAULT_STATE.principal,
    annualRate:
      params.has('rate') && Number.isFinite(rateParam) && rateParam >= 0
        ? clamp(rateParam, LIMITS.annualRate.min, LIMITS.annualRate.max)
        : DEFAULT_STATE.annualRate,
    tenureMonths:
      Number.isFinite(monthsParam) && monthsParam >= 1
        ? clamp(Math.round(monthsParam), LIMITS.tenureMonths.min, LIMITS.tenureMonths.max)
        : DEFAULT_STATE.tenureMonths,
  };
}

export default function App() {
  const initial = useMemo(() => getInitialValues(), []);

  const [principal, setPrincipal] = useState(initial.principal);
  const [annualRate, setAnnualRate] = useState(initial.annualRate);
  const [tenureMonths, setTenureMonths] = useState(initial.tenureMonths);
  const [tenureUnit, setTenureUnit] = useState('years');

  const activePresetId = useMemo(() => {
    const match = LOAN_PRESETS.find(
      (p) =>
        p.principal === principal &&
        Math.abs(p.annualRate - annualRate) < 0.001 &&
        p.tenureMonths === tenureMonths,
    );
    return match ? match.id : null;
  }, [principal, annualRate, tenureMonths]);

  const result = useMemo(
    () => calculateEmi({ principal, annualRate, tenureMonths }),
    [principal, annualRate, tenureMonths],
  );

  function applyPreset(preset) {
    setPrincipal(preset.principal);
    setAnnualRate(preset.annualRate);
    setTenureMonths(preset.tenureMonths);
  }

  function handleReset() {
    setPrincipal(DEFAULT_STATE.principal);
    setAnnualRate(DEFAULT_STATE.annualRate);
    setTenureMonths(DEFAULT_STATE.tenureMonths);
    setTenureUnit('years');
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }

  const displayedYears = Number((tenureMonths / 12).toFixed(2));

  function handleTenureChange(nextVal) {
    if (tenureUnit === 'years') {
      const months = clamp(
        Math.round(nextVal * 12),
        LIMITS.tenureMonths.min,
        LIMITS.tenureMonths.max,
      );
      setTenureMonths(months);
    } else {
      setTenureMonths(
        clamp(Math.round(nextVal), LIMITS.tenureMonths.min, LIMITS.tenureMonths.max),
      );
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50">
      <Navbar />
      <HeroHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6 sm:py-12">
        {/* Main EMI Calculator Card Grid */}
        <section aria-label="EMI calculator" className="grid gap-8 lg:grid-cols-[1.15fr_0.95fr]">
          {/* Left: Loan Parameters */}
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-neutral-200 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-brand-900 sm:text-xl">
                  Loan details
                </h2>
                <p className="text-xs text-neutral-500">
                  Pick a loan type preset or adjust sliders and exact values below.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-semibold text-neutral-600 ring-1 ring-neutral-200 transition hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            {/* Quick Loan Presets */}
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Loan presets">
              {LOAN_PRESETS.map((preset) => {
                const Icon = PRESET_ICONS[preset.id];
                const isActive = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    title={preset.note}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition ${
                      isActive
                        ? 'bg-brand-700 text-white shadow-2xs'
                        : 'bg-brand-50/70 text-brand-800 ring-1 ring-brand-200/80 hover:bg-brand-100'
                    }`}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              <SliderInputCard
                label="Loan Amount"
                hint="How much do you plan to borrow?"
                icon={IndianRupee}
                value={principal}
                min={LIMITS.principal.min}
                max={LIMITS.principal.max}
                step={LIMITS.principal.step}
                onChange={setPrincipal}
                prefix="₹"
                formatDisplay={formatIndianNumber}
                formatTick={formatCompactINR}
                quickValues={[
                  { label: '₹1 L', value: 100_000 },
                  { label: '₹5 L', value: 500_000 },
                  { label: '₹10 L', value: 1_000_000 },
                  { label: '₹25 L', value: 2_500_000 },
                  { label: '₹50 L', value: 5_000_000 },
                ]}
              />

              <SliderInputCard
                label="Interest Rate (p.a.)"
                hint="Annual reducing-balance interest rate"
                icon={Percent}
                value={annualRate}
                min={LIMITS.annualRate.min}
                max={LIMITS.annualRate.max}
                step={LIMITS.annualRate.step}
                onChange={(val) => setAnnualRate(Number(val.toFixed(2)))}
                suffix="% p.a."
                allowDecimal
                formatDisplay={(v) => String(Number(v.toFixed(2)))}
                formatTick={(v) => `${v}%`}
                quickValues={[
                  { label: '8.5%', value: 8.5 },
                  { label: '10.5%', value: 10.5 },
                  { label: '12.5%', value: 12.5 },
                  { label: '16%', value: 16 },
                ]}
              />

              <SliderInputCard
                label="Loan Tenure"
                hint={`Total ${tenureMonths} monthly ${tenureMonths === 1 ? 'EMI' : 'EMIs'}`}
                icon={Clock}
                value={tenureUnit === 'years' ? displayedYears : tenureMonths}
                min={tenureUnit === 'years' ? LIMITS.tenureYears.min : LIMITS.tenureMonths.min}
                max={tenureUnit === 'years' ? LIMITS.tenureYears.max : LIMITS.tenureMonths.max}
                step={tenureUnit === 'years' ? LIMITS.tenureYears.step : LIMITS.tenureMonths.step}
                onChange={handleTenureChange}
                suffix={tenureUnit === 'years' ? 'yrs' : 'mos'}
                allowDecimal={tenureUnit === 'years'}
                formatDisplay={(v) => String(v)}
                formatTick={(v) => (tenureUnit === 'years' ? `${v} Yr` : `${v} Mo`)}
                headerExtra={
                  <div
                    role="group"
                    aria-label="Tenure unit"
                    className="inline-flex rounded-lg bg-neutral-200/70 p-0.5 text-xs font-semibold"
                  >
                    <button
                      type="button"
                      onClick={() => setTenureUnit('years')}
                      className={`rounded-md px-2.5 py-1 transition ${
                        tenureUnit === 'years'
                          ? 'bg-white text-brand-900 shadow-2xs'
                          : 'text-neutral-600 hover:text-brand-900'
                      }`}
                    >
                      Yr
                    </button>
                    <button
                      type="button"
                      onClick={() => setTenureUnit('months')}
                      className={`rounded-md px-2.5 py-1 transition ${
                        tenureUnit === 'months'
                          ? 'bg-white text-brand-900 shadow-2xs'
                          : 'text-neutral-600 hover:text-brand-900'
                      }`}
                    >
                      Mo
                    </button>
                  </div>
                }
                quickValues={
                  tenureUnit === 'years'
                    ? [
                        { label: '1 Yr', value: 1 },
                        { label: '3 Yrs', value: 3 },
                        { label: '5 Yrs', value: 5 },
                        { label: '10 Yrs', value: 10 },
                        { label: '20 Yrs', value: 20 },
                      ]
                    : [
                        { label: '6 Mo', value: 6 },
                        { label: '12 Mo', value: 12 },
                        { label: '24 Mo', value: 24 },
                        { label: '36 Mo', value: 36 },
                        { label: '60 Mo', value: 60 },
                      ]
                }
              />
            </div>
          </div>

          {/* Right: Live EMI Output */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <EmiSummaryCard result={result} />
          </div>
        </section>

        {/* Tenure Comparison */}
        <TenureComparison
          principal={principal}
          annualRate={annualRate}
          tenureMonths={tenureMonths}
          onSelectTenure={(months) => setTenureMonths(months)}
        />

        {/* Affordability / CIBIL Readiness Check */}
        <AffordabilityCheck monthlyEmi={result.exactEmi} />

        {/* Yearly / Monthly Amortization Table */}
        <AmortizationSchedule
          monthlySchedule={result.monthlySchedule}
          yearlySchedule={result.yearlySchedule}
          principal={principal}
          annualRate={annualRate}
          tenureMonths={tenureMonths}
        />

        {/* CIBIL & EMI Education grounded in Credit Samadhaan's guide */}
        <CibilEmiGuideSection />
      </main>

      <Footer />
    </div>
  );
}
