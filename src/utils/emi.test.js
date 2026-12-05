import { describe, expect, it } from 'vitest';
import {
  buildTenureComparison,
  calculateEmi,
  evaluateAffordability,
  formatCompactINR,
  formatINR,
  formatTenureLabel,
} from './emi';

describe('calculateEmi', () => {
  it('computes standard reducing-balance EMI accurately', () => {
    // 10,00,000 at 10% p.a. for 12 months => 87,915.89/mo
    const res = calculateEmi({
      principal: 1_000_000,
      annualRate: 10,
      tenureMonths: 12,
    });

    expect(res.exactEmi).toBeCloseTo(87915.89, 2);
    expect(res.monthlyEmi).toBe(87916);
    expect(res.totalInterest).toBeCloseTo(54990.65, 1);
    expect(res.totalPayable).toBeCloseTo(1_054_990.65, 1);
    expect(res.monthlySchedule).toHaveLength(12);
    expect(res.yearlySchedule).toHaveLength(1);
    expect(res.monthlySchedule[11].closingBalance).toBe(0);
  });

  it('handles 0% interest rate without NaN or division by zero', () => {
    const res = calculateEmi({
      principal: 120_000,
      annualRate: 0,
      tenureMonths: 12,
    });

    expect(res.exactEmi).toBe(10_000);
    expect(res.monthlyEmi).toBe(10_000);
    expect(res.totalInterest).toBe(0);
    expect(res.totalPayable).toBe(120_000);
    expect(res.principalSharePct).toBe(100);
    expect(res.interestSharePct).toBe(0);
    expect(res.monthlySchedule[11].closingBalance).toBe(0);
  });

  it('reconciles schedule sums to principal and total interest', () => {
    const res = calculateEmi({
      principal: 2_500_000,
      annualRate: 8.75,
      tenureMonths: 185,
    });

    const sumPrincipal = res.monthlySchedule.reduce((acc, row) => acc + row.principalPaid, 0);
    const sumInterest = res.monthlySchedule.reduce((acc, row) => acc + row.interestPaid, 0);

    expect(sumPrincipal).toBeCloseTo(2_500_000, 2);
    expect(sumInterest).toBeCloseTo(res.totalInterest, 2);
    expect(res.yearlySchedule).toHaveLength(16);
    expect(res.yearlySchedule[15].monthsCount).toBe(5);
    expect(res.yearlySchedule[15].closingBalance).toBe(0);
  });

  it('handles zero principal safely', () => {
    const res = calculateEmi({
      principal: 0,
      annualRate: 12,
      tenureMonths: 24,
    });

    expect(res.monthlyEmi).toBe(0);
    expect(res.totalPayable).toBe(0);
    expect(res.monthlySchedule).toEqual([]);
  });
});

describe('formatting and helpers', () => {
  it('formats Indian currency and compact lakh/crore units', () => {
    expect(formatINR(500000)).toBe('₹5,00,000');
    expect(formatCompactINR(100000)).toBe('₹1 L');
    expect(formatCompactINR(15000000)).toBe('₹1.5 Cr');
    expect(formatTenureLabel(18)).toBe('1 yr 6 mos');
    expect(formatTenureLabel(60)).toBe('5 years');
  });

  it('builds shorter and longer tenure comparison options', () => {
    const options = buildTenureComparison({
      principal: 800_000,
      annualRate: 9.25,
      tenureMonths: 60,
    });

    expect(options).toHaveLength(3);
    expect(options[0].tenureMonths).toBe(48);
    expect(options[1].isCurrent).toBe(true);
    expect(options[2].tenureMonths).toBe(84);
    expect(options[0].interestDiff).toBeLessThan(0);
    expect(options[2].emiDiff).toBeLessThan(0);
  });

  it('evaluates FOIR affordability bands correctly', () => {
    expect(evaluateAffordability({ monthlyEmi: 20_000, monthlyIncome: 100_000 }).status).toBe('comfortable');
    expect(evaluateAffordability({ monthlyEmi: 42_000, monthlyIncome: 100_000 }).status).toBe('moderate');
    expect(evaluateAffordability({ monthlyEmi: 40_000, existingEmis: 15_000, monthlyIncome: 100_000 }).status).toBe(
      'stretched',
    );
  });
});
