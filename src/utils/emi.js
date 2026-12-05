export const LIMITS = {
  principal: { min: 10_000, max: 50_000_000, step: 5_000 },
  annualRate: { min: 0, max: 36, step: 0.1 },
  tenureMonths: { min: 1, max: 360, step: 1 },
  tenureYears: { min: 0.5, max: 30, step: 0.5 },
};

export const LOAN_PRESETS = [
  {
    id: 'home',
    label: 'Home Loan',
    principal: 4_000_000,
    annualRate: 8.75,
    tenureMonths: 240,
    note: 'Typical long-tenure secured loan',
  },
  {
    id: 'car',
    label: 'Car Loan',
    principal: 800_000,
    annualRate: 9.25,
    tenureMonths: 60,
    note: 'Standard 5-year auto finance',
  },
  {
    id: 'personal',
    label: 'Personal Loan',
    principal: 500_000,
    annualRate: 12.5,
    tenureMonths: 36,
    note: 'Unsecured loan — higher rate, shorter tenure',
  },
  {
    id: 'education',
    label: 'Education Loan',
    principal: 1_200_000,
    annualRate: 10.2,
    tenureMonths: 84,
    note: 'Higher-studies repayment estimate',
  },
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const indianNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(value, { decimals = false } = {}) {
  const num = Number.isFinite(value) ? value : 0;
  return decimals ? inrDecimalFormatter.format(num) : inrFormatter.format(Math.round(num));
}

export function formatIndianNumber(value) {
  const num = Number.isFinite(value) ? value : 0;
  return indianNumberFormatter.format(Math.round(num));
}

export function formatCompactINR(value) {
  const num = Number.isFinite(value) ? value : 0;
  if (num >= 10_000_000) {
    const cr = num / 10_000_000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }
  if (num >= 100_000) {
    const lakh = num / 100_000;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, '')} L`;
  }
  if (num >= 1_000) {
    const k = num / 1_000;
    return `₹${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/, '')}K`;
  }
  return `₹${Math.round(num)}`;
}

export function formatTenureLabel(months) {
  const totalMonths = Math.max(1, Math.round(months));
  const years = Math.floor(totalMonths / 12);
  const remMonths = totalMonths % 12;

  if (years === 0) {
    return `${remMonths} ${remMonths === 1 ? 'month' : 'months'}`;
  }
  if (remMonths === 0) {
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  }
  return `${years} ${years === 1 ? 'yr' : 'yrs'} ${remMonths} ${remMonths === 1 ? 'mo' : 'mos'}`;
}

export function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes monthly EMI, totals, and full month-by-month amortization schedule
 * using standard reducing-balance math, safely handling 0% interest.
 */
export function calculateEmi({ principal, annualRate, tenureMonths }) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeRate = Math.max(0, Number(annualRate) || 0);
  const safeMonths = Math.max(1, Math.round(Number(tenureMonths) || 1));

  if (safePrincipal === 0) {
    return {
      principal: 0,
      annualRate: safeRate,
      tenureMonths: safeMonths,
      exactEmi: 0,
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalSharePct: 0,
      interestSharePct: 0,
      monthlySchedule: [],
      yearlySchedule: [],
    };
  }

  const monthlyRate = safeRate / 12 / 100;
  let exactEmi;

  if (monthlyRate === 0) {
    exactEmi = safePrincipal / safeMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, safeMonths);
    exactEmi = (safePrincipal * monthlyRate * factor) / (factor - 1);
  }

  const monthlySchedule = [];
  let balance = safePrincipal;
  let cumulativeInterest = 0;
  let cumulativePrincipal = 0;

  for (let month = 1; month <= safeMonths; month += 1) {
    const openingBalance = balance;
    const interestForMonth = monthlyRate === 0 ? 0 : openingBalance * monthlyRate;

    // On the final month, settle the exact remaining balance to eliminate floating-point drift.
    const isLastMonth = month === safeMonths;
    const principalForMonth = isLastMonth
      ? openingBalance
      : Math.min(openingBalance, exactEmi - interestForMonth);
    const totalPayment = principalForMonth + interestForMonth;
    const closingBalance = isLastMonth ? 0 : Math.max(0, openingBalance - principalForMonth);

    cumulativeInterest += interestForMonth;
    cumulativePrincipal += principalForMonth;
    balance = closingBalance;

    monthlySchedule.push({
      month,
      year: Math.ceil(month / 12),
      openingBalance,
      emi: totalPayment,
      principalPaid: principalForMonth,
      interestPaid: interestForMonth,
      closingBalance,
      cumulativePrincipal,
      cumulativeInterest,
    });
  }

  const totalInterest = cumulativeInterest;
  const totalPayable = safePrincipal + totalInterest;
  const principalSharePct = totalPayable > 0 ? (safePrincipal / totalPayable) * 100 : 100;
  const interestSharePct = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;

  const yearlySchedule = buildYearlySchedule(monthlySchedule);

  return {
    principal: safePrincipal,
    annualRate: safeRate,
    tenureMonths: safeMonths,
    exactEmi,
    monthlyEmi: Math.round(exactEmi),
    totalInterest,
    totalPayable,
    principalSharePct,
    interestSharePct,
    monthlySchedule,
    yearlySchedule,
  };
}

export function buildYearlySchedule(monthlySchedule) {
  const yearMap = new Map();

  for (const row of monthlySchedule) {
    const existing = yearMap.get(row.year);
    if (!existing) {
      yearMap.set(row.year, {
        year: row.year,
        monthsCount: 1,
        openingBalance: row.openingBalance,
        principalPaid: row.principalPaid,
        interestPaid: row.interestPaid,
        totalPaid: row.emi,
        closingBalance: row.closingBalance,
      });
    } else {
      existing.monthsCount += 1;
      existing.principalPaid += row.principalPaid;
      existing.interestPaid += row.interestPaid;
      existing.totalPaid += row.emi;
      existing.closingBalance = row.closingBalance;
    }
  }

  return Array.from(yearMap.values()).map((yr) => ({
    ...yr,
    principalSharePct: yr.totalPaid > 0 ? (yr.principalPaid / yr.totalPaid) * 100 : 0,
  }));
}

/**
 * Generates up to 3 tenure comparison options around the user's current tenure
 * so they can weigh monthly cash-flow comfort against total interest cost.
 */
export function buildTenureComparison({ principal, annualRate, tenureMonths }) {
  const candidates = new Set();
  const shorterDelta = tenureMonths > 60 ? 24 : tenureMonths > 24 ? 12 : 6;
  const longerDelta = tenureMonths >= 60 ? 24 : 12;

  const shorter = Math.max(LIMITS.tenureMonths.min, tenureMonths - shorterDelta);
  const longer = Math.min(LIMITS.tenureMonths.max, tenureMonths + longerDelta);

  if (shorter < tenureMonths) candidates.add(shorter);
  candidates.add(tenureMonths);
  if (longer > tenureMonths) candidates.add(longer);

  const current = calculateEmi({ principal, annualRate, tenureMonths });

  return Array.from(candidates)
    .sort((a, b) => a - b)
    .map((months) => {
      const calc = months === tenureMonths ? current : calculateEmi({ principal, annualRate, tenureMonths: months });
      return {
        tenureMonths: months,
        label: formatTenureLabel(months),
        isCurrent: months === tenureMonths,
        monthlyEmi: calc.exactEmi,
        totalInterest: calc.totalInterest,
        interestDiff: calc.totalInterest - current.totalInterest,
        emiDiff: calc.exactEmi - current.exactEmi,
      };
    });
}

/**
 * Evaluates EMI-to-Income Ratio (FOIR) to highlight repayment comfort and CIBIL DPD risk.
 */
export function evaluateAffordability({ monthlyEmi, monthlyIncome, existingEmis = 0 }) {
  const income = Math.max(0, Number(monthlyIncome) || 0);
  const existing = Math.max(0, Number(existingEmis) || 0);
  const newEmi = Math.max(0, Number(monthlyEmi) || 0);
  const totalMonthlyObligation = newEmi + existing;

  if (income <= 0) {
    return {
      status: 'empty',
      foirPct: 0,
      newEmiPct: 0,
      totalMonthlyObligation,
      remainingIncome: 0,
    };
  }

  const foirPct = (totalMonthlyObligation / income) * 100;
  const newEmiPct = (newEmi / income) * 100;
  const remainingIncome = Math.max(0, income - totalMonthlyObligation);

  let status = 'comfortable';
  let title = 'Comfortable EMI load';
  let summary =
    'Your total EMIs stay within 35% of take-home income, leaving healthy room for monthly expenses and an auto-debit buffer.';

  if (foirPct > 50) {
    status = 'stretched';
    title = 'High EMI load (over 50% of income)';
    summary =
      'Lenders often cap total EMIs near 45%–50% of income. A tight month could risk a missed EMI, and even one late payment shows as Days Past Due (DPD) on your CIBIL report.';
  } else if (foirPct > 35) {
    status = 'moderate';
    title = 'Manageable, watch your cash buffer';
    summary =
      'Total EMIs take 35%–50% of your income. Keep at least 2 months of EMI in your bank account so auto-debit never bounces.';
  }

  return {
    status,
    title,
    summary,
    foirPct,
    newEmiPct,
    totalMonthlyObligation,
    remainingIncome,
  };
}
