export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
  annualRate: number;
  tenureMonths: number;
  breakdown: Array<{
    month: number;
    principalPaid: number;
    interestPaid: number;
    balance: number;
  }>;
}

/**
 * Standard Reducing Balance EMI Formula:
 * P * r * (1 + r)^n / ((1 + r)^n - 1)
 * where r = annualRate / 12 / 100
 */
export function calculateEmi(principal: number, annualRate: number, tenureMonths: number): EmiResult {
  const p = Math.max(0, principal);
  const r = annualRate / 12 / 100;
  const n = Math.max(1, tenureMonths);

  if (p === 0 || r === 0) {
    return {
      monthlyEmi: Math.round(p / n),
      totalInterest: 0,
      totalPayment: p,
      principal: p,
      annualRate,
      tenureMonths: n,
      breakdown: []
    };
  }

  const factor = Math.pow(1 + r, n);
  const emi = Math.round((p * r * factor) / (factor - 1));
  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - p);

  // Generate monthly amortization schedule
  const breakdown: EmiResult['breakdown'] = [];
  let remainingBalance = p;

  for (let month = 1; month <= n; month++) {
    const interestForMonth = Math.round(remainingBalance * r);
    const principalForMonth = Math.min(remainingBalance, emi - interestForMonth);
    remainingBalance = Math.max(0, remainingBalance - principalForMonth);

    breakdown.push({
      month,
      principalPaid: principalForMonth,
      interestPaid: interestForMonth,
      balance: remainingBalance
    });
  }

  return {
    monthlyEmi: emi,
    totalInterest,
    totalPayment,
    principal: p,
    annualRate,
    tenureMonths: n,
    breakdown
  };
}

export function formatIndianCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatLakhs(amountInRupees: number): string {
  const lakhs = amountInRupees / 100000;
  return `₹${lakhs.toFixed(lakhs % 1 === 0 ? 0 : 1)} Lakh`;
}
