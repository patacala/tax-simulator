/**
 * Tax Calculation Engine
 * 
 * This is the core calculation module that computes federal tax estimates.
 * It's designed to be pure, testable, and follow IRS calculation methodology.
 * 
 * Calculation Flow:
 * 1. Aggregate all W-2 income (gross income)
 * 2. Calculate AGI (for now, same as gross income)
 * 3. Apply standard deduction
 * 4. Calculate taxable income
 * 5. Apply progressive tax brackets
 * 6. Calculate and apply credits
 * 7. Compare to withholding to determine refund/balance
 * 8. Generate educational flags and insights
 */

import {
  FilingStatus,
  W2Form,
  Dependent,
  SimulationInput,
  SimulationResult,
  TaxCalculationBreakdown,
  SimulationFlag,
  FlagType,
} from './types';
import {
  STANDARD_DEDUCTION_2024,
  TAX_BRACKETS_2024,
  CHILD_TAX_CREDIT_2024,
  OTHER_DEPENDENT_CREDIT_2024,
} from './constants';

/**
 * Calculate total gross income from all W-2 forms
 */
export function calculateGrossIncome(w2Forms: W2Form[]): number {
  return w2Forms.reduce((sum, w2) => sum + w2.wages, 0);
}

/**
 * Calculate total federal withholding from all W-2 forms
 */
export function calculateTotalWithholding(w2Forms: W2Form[]): number {
  return w2Forms.reduce((sum, w2) => sum + w2.federal_withholding, 0);
}

/**
 * Get standard deduction based on filing status
 */
export function getStandardDeduction(filingStatus: FilingStatus): number {
  return STANDARD_DEDUCTION_2024[filingStatus];
}

/**
 * Calculate taxable income (AGI minus standard deduction, minimum 0)
 */
export function calculateTaxableIncome(
  adjustedGrossIncome: number,
  standardDeduction: number
): number {
  return Math.max(0, adjustedGrossIncome - standardDeduction);
}

/**
 * Calculate federal income tax using progressive tax brackets
 * 
 * This function implements the marginal tax rate system:
 * - Income is taxed at different rates as it crosses bracket thresholds
 * - Only the amount within each bracket is taxed at that bracket's rate
 * 
 * Example: For single filer with $50,000 taxable income:
 * - First $11,600 taxed at 10% = $1,160
 * - Next $35,550 ($47,150 - $11,600) taxed at 12% = $4,266
 * - Remaining $2,850 ($50,000 - $47,150) taxed at 22% = $627
 * - Total tax: $6,053
 */
export function calculateFederalTax(
  taxableIncome: number,
  filingStatus: FilingStatus
): number {
  const brackets = TAX_BRACKETS_2024[filingStatus];
  let totalTax = 0;
  let remainingIncome = taxableIncome;

  for (let i = 0; i < brackets.length; i++) {
    const bracket = brackets[i];
    const nextBracket = brackets[i + 1];

    // Determine the amount of income taxed in this bracket
    let incomeInBracket: number;
    
    if (nextBracket) {
      // Not the last bracket - tax up to the next threshold
      incomeInBracket = Math.min(
        remainingIncome,
        nextBracket.threshold - bracket.threshold
      );
    } else {
      // Last bracket - tax all remaining income
      incomeInBracket = remainingIncome;
    }

    if (incomeInBracket <= 0) break;

    // Apply this bracket's rate to the income in this bracket
    totalTax += incomeInBracket * bracket.rate;
    remainingIncome -= incomeInBracket;

    if (remainingIncome <= 0) break;
  }

  return Math.round(totalTax * 100) / 100; // Round to cents
}

/**
 * Calculate Child Tax Credit
 * 
 * Rules:
 * - $2,000 per qualifying child under age 17
 * - Phases out at higher income levels
 * - Conservative implementation (doesn't include refundable portion)
 */
export function calculateChildTaxCredit(
  dependents: Dependent[],
  adjustedGrossIncome: number,
  filingStatus: FilingStatus
): number {
  // Count qualifying children (under age 17)
  const qualifyingChildren = dependents.filter(
    (dep) => dep.age < CHILD_TAX_CREDIT_2024.age_limit
  );

  if (qualifyingChildren.length === 0) return 0;

  // Base credit amount
  let credit = qualifyingChildren.length * CHILD_TAX_CREDIT_2024.amount_per_child;

  // Apply phase-out if income exceeds threshold
  const threshold =
    filingStatus === 'married_joint'
      ? CHILD_TAX_CREDIT_2024.phase_out_threshold_married_joint
      : CHILD_TAX_CREDIT_2024.phase_out_threshold_single;

  if (adjustedGrossIncome > threshold) {
    const excessIncome = adjustedGrossIncome - threshold;
    const reduction = Math.ceil(excessIncome / 1000) * 50; // $50 reduction per $1,000
    credit = Math.max(0, credit - reduction);
  }

  return credit;
}

/**
 * Calculate Other Dependent Credit
 * 
 * For dependents who don't qualify for Child Tax Credit
 * (e.g., dependents age 17+, elderly parents, etc.)
 */
export function calculateOtherDependentCredit(dependents: Dependent[]): number {
  // Count non-qualifying dependents (age 17+)
  const otherDependents = dependents.filter(
    (dep) => dep.age >= CHILD_TAX_CREDIT_2024.age_limit
  );

  return otherDependents.length * OTHER_DEPENDENT_CREDIT_2024.amount_per_dependent;
}

/**
 * Generate educational flags and insights based on the simulation
 * 
 * These flags help users understand their tax situation and identify
 * potential issues or opportunities
 */
export function generateFlags(
  input: SimulationInput,
  breakdown: TaxCalculationBreakdown
): SimulationFlag[] {
  const flags: SimulationFlag[] = [];

  // Check for job changes (multiple W-2s for same owner)
  const taxpayerW2s = input.w2Forms.filter((w2) => w2.owner === 'taxpayer');
  if (taxpayerW2s.length > 1) {
    flags.push({
      type: 'job_change_detected',
      severity: 'info',
      title: 'Multiple Jobs Detected',
      description: `You have ${taxpayerW2s.length} W-2 forms. This could indicate a job change during the year or multiple simultaneous jobs. Be sure withholding was calculated correctly.`,
    });
  }

  const spouseW2s = input.w2Forms.filter((w2) => w2.owner === 'spouse');
  if (input.filing_status === 'married_joint' && taxpayerW2s.length > 0 && spouseW2s.length > 0) {
    flags.push({
      type: 'dual_income',
      severity: 'info',
      title: 'Dual-Income Household',
      description: 'Both taxpayer and spouse have income. Ensure withholding accounts for combined income to avoid underwithholding.',
    });
  }

  // Check for underwithholding (might owe money)
  if (breakdown.refund_or_balance < 0 && Math.abs(breakdown.refund_or_balance) > 1000) {
    flags.push({
      type: 'underwithholding_risk',
      severity: 'warning',
      title: 'Potential Underwithholding',
      description: `Based on this simulation, you may owe approximately $${Math.abs(breakdown.refund_or_balance).toFixed(2)}. Consider adjusting your W-4 withholding to avoid penalties.`,
    });
  }

  // Check for overwithholding (large refund)
  if (breakdown.refund_or_balance > 2000) {
    flags.push({
      type: 'overwithholding_detected',
      severity: 'suggestion',
      title: 'Potential Overwithholding',
      description: `Based on this simulation, you may receive a refund of approximately $${breakdown.refund_or_balance.toFixed(2)}. You could adjust your W-4 to receive more in your paycheck throughout the year.`,
    });
  }

  // Check for available dependent credits
  if (input.dependents.length > 0) {
    const childrenCount = input.dependents.filter(
      (d) => d.age < CHILD_TAX_CREDIT_2024.age_limit
    ).length;
    
    if (childrenCount > 0) {
      flags.push({
        type: 'dependent_credit_available',
        severity: 'info',
        title: 'Child Tax Credit Applied',
        description: `You have ${childrenCount} qualifying ${childrenCount === 1 ? 'child' : 'children'} for the Child Tax Credit. This simulation includes $${breakdown.child_tax_credit.toFixed(2)} in credits.`,
      });
    }
  }

  // Standard deduction info
  flags.push({
    type: 'standard_deduction_applied',
    severity: 'info',
    title: 'Standard Deduction Used',
    description: `This simulation uses the standard deduction of $${breakdown.standard_deduction.toFixed(2)}. If you have significant itemizable expenses (mortgage interest, charitable donations, etc.), itemizing might be better.`,
  });

  // Check for partial year employment
  const hasPartialYearEmployment = input.w2Forms.some((w2) => {
    if (!w2.start_date && !w2.end_date) return false;
    // Simple check - more sophisticated logic could be added
    return true;
  });

  if (hasPartialYearEmployment) {
    flags.push({
      type: 'partial_year_employment',
      severity: 'info',
      title: 'Partial Year Employment Detected',
      description: 'One or more W-2 forms indicate partial year employment. Ensure withholding was appropriate for the income earned.',
    });
  }

  return flags;
}

/**
 * Main calculation function - orchestrates the entire tax calculation
 * 
 * This is the primary entry point for tax calculations.
 * It takes complete simulation input and returns detailed results.
 */
export function calculateTax(input: SimulationInput): SimulationResult {
  // Step 1: Calculate gross income from all W-2s
  const gross_income = calculateGrossIncome(input.w2Forms);

  // Step 2: Calculate AGI (Adjusted Gross Income)
  // For W-2 only simulation, AGI = gross income
  // Future: subtract adjustments (IRA contributions, student loan interest, etc.)
  const adjusted_gross_income = gross_income;

  // Step 3: Get standard deduction
  const standard_deduction = getStandardDeduction(input.filing_status);

  // Step 4: Calculate taxable income
  const taxable_income = calculateTaxableIncome(
    adjusted_gross_income,
    standard_deduction
  );

  // Step 5: Calculate tax before credits using progressive brackets
  const tax_before_credits = calculateFederalTax(
    taxable_income,
    input.filing_status
  );

  // Step 6: Calculate credits
  const child_tax_credit = calculateChildTaxCredit(
    input.dependents,
    adjusted_gross_income,
    input.filing_status
  );

  const other_credits = calculateOtherDependentCredit(input.dependents);
  const total_credits = child_tax_credit + other_credits;

  // Step 7: Calculate final estimated tax (after credits, minimum 0)
  const estimated_tax = Math.max(0, tax_before_credits - total_credits);

  // Step 8: Calculate total withholding from W-2s
  const total_withholding = calculateTotalWithholding(input.w2Forms);

  // Step 9: Calculate refund or balance due
  // Positive = refund, Negative = owe money
  const refund_or_balance = total_withholding - estimated_tax;

  // Build complete breakdown
  const breakdown: TaxCalculationBreakdown = {
    gross_income,
    adjusted_gross_income,
    standard_deduction,
    taxable_income,
    tax_before_credits,
    child_tax_credit,
    other_credits,
    total_credits,
    estimated_tax,
    total_withholding,
    refund_or_balance,
  };

  // Generate educational flags
  const flags = generateFlags(input, breakdown);

  return {
    breakdown,
    flags,
  };
}

/**
 * Utility function to format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Utility function to format tax rate as percentage
 */
export function formatTaxRate(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

